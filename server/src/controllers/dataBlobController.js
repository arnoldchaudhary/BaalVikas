const { getBlob, upsertBlob, deleteBlob, listBlobs } = require("../services/dataBlobService");
const { getIO } = require("../socket");
const prisma = require("../lib/prisma");
const { notifyParent, notifyParentViaNotification, buildActivityMessage } = require("../services/notificationService");

async function listAllBlobs(req, res, next) {
  try {
    const items = await listBlobs();
    res.json({ items });
  } catch (error) {
    next(error);
  }
}

const PARENT_ALLOWED_BLOBS = new Set(["axion_daily_logs", "axion_teacher_tags", "axion_announcements"]);
const EMPTY_DEFAULT_BLOBS = new Set([
  "axion_daily_logs",
  "axion_teacher_tags",
  "axion_announcements",
  "axion_class_list",
  "axion_teacher_classrooms",
  "axion_behaviour_entries",
  "axion_attendance",
]);

async function getBlobByKey(req, res, next) {
  try {
    const { key } = req.params;
    const isParent = req.user?.role === "PARENT";
    if (isParent && !PARENT_ALLOWED_BLOBS.has(key)) {
      return res.status(403).json({ error: "Forbidden. You do not have access to this data." });
    }
    const data = await getBlob(key);
    if (data === null) {
      if (EMPTY_DEFAULT_BLOBS.has(key)) {
        return res.json({ key, data: {} });
      }
      res.status(404).json({ error: "Blob not found" });
      return;
    }
    // Filter child-keyed blobs strictly to the parent's linked child(ren)
    if (isParent && (key === "axion_daily_logs" || key === "axion_teacher_tags")) {
      const email = req.user?.email;
      const linked = email
        ? await prisma.student.findMany({
            where: { parentEmail: { equals: email, mode: "insensitive" } },
            select: { id: true },
          })
        : [];
      const allowed = new Set(linked.map((s) => s.id));
      let parsed = data;
      if (typeof data === "string") {
        try { parsed = JSON.parse(data); } catch { parsed = {}; }
      }
      const filtered = {};
      if (parsed && typeof parsed === "object") {
        for (const [sid, val] of Object.entries(parsed)) {
          if (allowed.has(sid)) filtered[sid] = val;
        }
      }
      return res.json({ key, data: filtered });
    }
    res.json({ key, data });
  } catch (error) {
    next(error);
  }
}

async function putBlob(req, res, next) {
  try {
    const isDailyLogs = req.params.key === "axion_daily_logs";
    const prevLogs = isDailyLogs ? await getBlob(req.params.key).catch(() => null) : null;
    const result = await upsertBlob(req.params.key, req.body);
    res.json(result);

    try {
      const io = getIO();
      if (io && isDailyLogs) {
        io.emit("daily_logs_updated");
        // Only notify parents whose child's log for today actually changed
        notifyParentsAboutDailyLogs(req.body, prevLogs, req.user?.userId).catch(() => {});
      }
    } catch (e) {
      console.warn("Socket emit failed:", e.message);
    }
  } catch (error) {
    next(error);
  }
}

async function notifyParentsAboutDailyLogs(logsData, prevLogsRaw, actorId) {
  if (!logsData || !actorId) return;
  let prevLogs = prevLogsRaw;
  if (typeof prevLogsRaw === "string") {
    try { prevLogs = JSON.parse(prevLogsRaw); } catch { prevLogs = {}; }
  }
  prevLogs = prevLogs && typeof prevLogs === "object" ? prevLogs : {};
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());
  const MOOD_MAP = { happy: '😊 Happy', okay: '😐 Okay', tired: '😴 Tired', sad: '😢 Sad', fussy: '😣 Fussy' };
  for (const [studentId, dates] of Object.entries(logsData)) {
    const dayLog = dates?.[today];
    if (!dayLog) continue;
    const prevDayLog = prevLogs[studentId]?.[today];
    if (prevDayLog && JSON.stringify(prevDayLog) === JSON.stringify(dayLog)) continue;
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      select: { fullName: true, parentEmail: true },
    });
    if (!student || !student.parentEmail) continue;

    const lines = [];
    if (dayLog.mood && MOOD_MAP[dayLog.mood]) lines.push(`Mood: ${MOOD_MAP[dayLog.mood]}`);
    if (dayLog.overallRating > 0) lines.push(`Rating: ${dayLog.overallRating}/5 ⭐`);
    if (dayLog.ate) lines.push(`Ate${dayLog.ateRefused ? ' (refused to eat!)' : ''}${dayLog.ateDetails ? ': ' + dayLog.ateDetails : ''}${dayLog.ateTime ? ' @ ' + dayLog.ateTime : ''}`);
    if (dayLog.snack) lines.push(`Snack${dayLog.snackRefused ? ' (refused)' : ''}${dayLog.snackDetails ? ': ' + dayLog.snackDetails : ''}${dayLog.snackTime ? ' @ ' + dayLog.snackTime : ''}`);
    if (dayLog.nap) lines.push(`Slept${dayLog.napDetails ? ': ' + dayLog.napDetails : ''}${dayLog.napTime ? ' @ ' + dayLog.napTime : ''}`);
    if (dayLog.play) lines.push(`Played${dayLog.playDetails ? ': ' + dayLog.playDetails : ''}${dayLog.playTime ? ' @ ' + dayLog.playTime : ''}`);
    if (dayLog.outdoor) lines.push(`Outdoor${dayLog.outdoorDetails ? ': ' + dayLog.outdoorDetails : ''}${dayLog.outdoorTime ? ' @ ' + dayLog.outdoorTime : ''}`);
    if (dayLog.learning) lines.push(`📚 Learning: ${dayLog.learning}`);
    if (dayLog.social) lines.push(`👥 Social: ${dayLog.social}`);
    if (dayLog.health) lines.push(`❤️ Health: ${dayLog.health}`);
    if (dayLog.note) lines.push(`📝 ${dayLog.note}`);
    if (lines.length === 0) continue;

    const msg = `📋 Today's report for ${student.fullName}:\n${lines.join('\n')}`;
    await notifyParent(studentId, msg, actorId);
    const summary = lines.slice(0, 3).join('. ');
    await notifyParentViaNotification(studentId, `Daily log updated: ${student.fullName}`, summary, "daily_log", null).catch(err => console.error("[dataBlobController] notifyParentViaNotification:", err.message));
  }
}

async function removeBlob(req, res, next) {
  try {
    const result = await deleteBlob(req.params.key);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = { listAllBlobs, getBlobByKey, putBlob, removeBlob };
