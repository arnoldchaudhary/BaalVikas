const prisma = require("../lib/prisma");
const { notifyParent, notifyParentViaNotification, buildAttendanceMessage } = require("./notificationService");

/**
 * Get attendance records for a given date.
 * Returns a map of { studentId: status } for that date.
 * Optionally filtered by classroomName.
 */
async function getAttendanceByDate(dateStr, user) {
  const records = await prisma.attendanceRecord.findMany({
    where: { date: dateStr },
  });

  // Parents can only see their own child's attendance
  if (user.role === "PARENT") {
    const parentEmail = user.email;
    if (!parentEmail) return {};
    const linkedStudents = await prisma.student.findMany({
      where: { parentEmail: { equals: parentEmail, mode: "insensitive" } },
      select: { id: true },
    });
    const allowedIds = new Set(linkedStudents.map((s) => s.id));
    return records
      .filter((r) => allowedIds.has(r.studentId))
      .reduce((acc, r) => {
        acc[r.studentId] = r.status;
        return acc;
      }, {});
  }

  return records.reduce((acc, r) => {
    acc[r.studentId] = r.status;
    return acc;
  }, {});
}

/**
 * Get attendance records for a student across a date range.
 * Used for monthly reports and history.
 */
async function getAttendanceByStudent(studentId, user, fromDate, toDate) {
  // Parents can only see their own child
  if (user.role === "PARENT") {
    const parentEmail = user.email;
    const student = await prisma.student.findUnique({ where: { id: studentId } });
    if (
      !student ||
      !parentEmail ||
      student.parentEmail?.toLowerCase() !== parentEmail.toLowerCase()
    ) {
      const err = new Error("Unauthorized");
      err.statusCode = 403;
      throw err;
    }
  }

  const where = { studentId };
  if (fromDate || toDate) {
    where.date = {};
    if (fromDate) where.date.gte = fromDate;
    if (toDate) where.date.lte = toDate;
  }

  const records = await prisma.attendanceRecord.findMany({
    where,
    orderBy: { date: "desc" },
  });

  const total = records.length;
  const present = records.filter((r) => r.status === "present" || r.status === "late").length;
  const absent = records.filter((r) => r.status === "absent").length;
  const leave = records.filter((r) => r.status === "leave").length;
  const pct = total > 0 ? Math.round((present / total) * 100) : 0;

  return {
    studentId,
    records: records.map((r) => ({
      date: r.date,
      status: r.status,
      note: r.note || null,
    })),
    summary: { total, present, absent, leave, pct },
  };
}

/**
 * Save (upsert) attendance for a full day.
 * Accepts { records: { [studentId]: status }, date: 'YYYY-MM-DD', note?: string }
 * Only teachers and admins can mark attendance.
 */
async function saveAttendance(data, user) {
  if (user.role === "PARENT") {
    const err = new Error("Parents cannot mark attendance.");
    err.statusCode = 403;
    throw err;
  }

  const { date, records } = data;
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !records || typeof records !== "object") {
    const err = new Error("Valid date (YYYY-MM-DD) and records object are required.");
    err.statusCode = 400;
    throw err;
  }

  const ALLOWED_STATUSES = new Set(["present", "absent", "late", "leave"]);
  const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/;
  const studentIds = Object.keys(records).filter((id) => OBJECT_ID_RE.test(id));
  if (studentIds.length === 0) return { saved: 0, date };

  // Delete records explicitly cleared (null/empty), upsert valid status enum entries
  const ops = [];
  const absentIds = [];
  for (const studentId of studentIds) {
    const status = records[studentId];
    if (status === null || status === undefined || status === "") {
      ops.push(
        prisma.attendanceRecord.deleteMany({
          where: { studentId, date },
        })
      );
      continue;
    }
    if (!ALLOWED_STATUSES.has(status)) {
      const err = new Error(`Invalid attendance status: ${status}`);
      err.statusCode = 400;
      throw err;
    }
    ops.push(
      prisma.attendanceRecord.upsert({
        where: { studentId_date: { studentId, date } },
        update: {
          status,
          markedBy: user.userId,
          updatedAt: new Date(),
        },
        create: {
          studentId,
          date,
          status,
          markedBy: user.userId,
        },
      })
    );
    if (status === "absent") absentIds.push(studentId);
  }

  await Promise.all(ops);

  // Auto-notify parents of absent students
  for (const studentId of absentIds) {
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      select: { fullName: true, parentEmail: true },
    });
    if (student && student.parentEmail) {
      const msg = buildAttendanceMessage(student.fullName, "absent");
      await notifyParent(studentId, msg, user.userId).catch(() => {});
      await notifyParentViaNotification(studentId, `${student.fullName} is absent`, "Marked absent today", "attendance", null).catch(err => console.error("[attendanceService] notifyParentViaNotification:", err.message));
    }
  }

  return { saved: studentIds.length, date };
}

/**
 * Get a monthly attendance report for all students.
 * Returns per-student summary for the given month (YYYY-MM).
 */
async function getMonthlyReport(month, user) {
  if (user.role === "PARENT") {
    const err = new Error("Unauthorized");
    err.statusCode = 403;
    throw err;
  }

  // month = 'YYYY-MM'
  if (!month || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
    const err = new Error("Valid month (YYYY-MM) is required.");
    err.statusCode = 400;
    throw err;
  }
  const fromDate = `${month}-01`;
  const year = parseInt(month.split("-")[0]);
  const mon = parseInt(month.split("-")[1]);
  const lastDay = new Date(year, mon, 0).getDate();
  const toDate = `${month}-${String(lastDay).padStart(2, "0")}`;

  const records = await prisma.attendanceRecord.findMany({
    where: { date: { gte: fromDate, lte: toDate } },
  });

  const students = await prisma.student.findMany({
    select: { id: true, fullName: true, className: true },
  });

  const byStudent = {};
  for (const s of students) {
    byStudent[s.id] = {
      studentId: s.id,
      name: s.fullName,
      class: s.className,
      present: 0,
      absent: 0,
      late: 0,
      leave: 0,
      total: 0,
      pct: 0,
    };
  }

  for (const r of records) {
    if (!byStudent[r.studentId]) continue;
    byStudent[r.studentId].total++;
    if (r.status === "present") byStudent[r.studentId].present++;
    else if (r.status === "absent") byStudent[r.studentId].absent++;
    else if (r.status === "late") byStudent[r.studentId].late++;
    else if (r.status === "leave") byStudent[r.studentId].leave++;
  }

  for (const id of Object.keys(byStudent)) {
    const s = byStudent[id];
    const attended = s.present + s.late;
    s.pct = s.total > 0 ? Math.round((attended / s.total) * 100) : 0;
  }

  return {
    month,
    fromDate,
    toDate,
    students: Object.values(byStudent),
  };
}

/**
 * Get a weekly attendance summary for the given ISO week start (Sunday).
 * Returns data for Sunday through Friday (6 days).
 */
async function getWeeklyReport(weekStart, user) {
  if (!weekStart || !/^\d{4}-\d{2}-\d{2}$/.test(weekStart)) {
    const err = new Error("Valid weekStart (YYYY-MM-DD) is required.");
    err.statusCode = 400;
    throw err;
  }
  const [wy, wm, wd] = weekStart.split("-").map(Number);
  const start = new Date(Date.UTC(wy, wm - 1, wd));
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 5);
  const weekStartStr = start.toISOString().slice(0, 10);
  const weekEndStr = end.toISOString().slice(0, 10);

  const records = await prisma.attendanceRecord.findMany({
    where: { date: { gte: weekStartStr, lte: weekEndStr } },
  });

  // Parents only see their own child
  let allowedIds = null;
  if (user.role === "PARENT") {
    const linkedStudents = await prisma.student.findMany({
      where: { parentEmail: { equals: user.email, mode: "insensitive" } },
      select: { id: true },
    });
    allowedIds = new Set(linkedStudents.map((s) => s.id));
  }

  const dailyBreakdown = {};
  const byStudent = {};
  for (let i = 0; i < 6; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const ds = d.toISOString().slice(0, 10);
    dailyBreakdown[ds] = { present: 0, late: 0, absent: 0, leave: 0, total: 0 };
  }

  for (const r of records) {
    if (allowedIds && !allowedIds.has(r.studentId)) continue;
    if (!dailyBreakdown[r.date]) dailyBreakdown[r.date] = { present: 0, late: 0, absent: 0, leave: 0, total: 0 };
    dailyBreakdown[r.date][r.status] = (dailyBreakdown[r.date][r.status] || 0) + 1;
    dailyBreakdown[r.date].total++;

    if (!byStudent[r.studentId]) {
      byStudent[r.studentId] = { present: 0, late: 0, absent: 0, leave: 0, total: 0 };
    }
    byStudent[r.studentId][r.status]++;
    byStudent[r.studentId].total++;
  }

  let totalPresent = 0, totalLate = 0, totalAbsent = 0, totalLeave = 0;
  Object.values(dailyBreakdown).forEach((d) => {
    totalPresent += d.present;
    totalLate += d.late;
    totalAbsent += d.absent;
    totalLeave += d.leave;
  });
  const overall = totalPresent + totalLate + totalAbsent + totalLeave;
  const overallRate = overall > 0 ? Math.round(((totalPresent + totalLate) / overall) * 100) : 0;

  return {
    weekStart: weekStartStr,
    weekEnd: weekEndStr,
    dailyBreakdown: Object.entries(dailyBreakdown).map(([date, counts]) => ({ date, ...counts })),
    summary: {
      totalPresent,
      totalLate,
      totalAbsent,
      totalLeave,
      overall,
      overallRate,
    },
  };
}

module.exports = {
  getAttendanceByDate,
  getAttendanceByStudent,
  saveAttendance,
  getMonthlyReport,
  getWeeklyReport,
};
