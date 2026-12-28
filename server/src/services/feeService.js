const prisma = require("../lib/prisma");
const { createNotification } = require("./notificationService");

function mapStatus(status) {
  return status.toLowerCase();
}

function mapTerm(term) {
  return term.toLowerCase().replace(/_/g, "-");
}

function formatNPR(amount) {
  return `Rs. ${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(Number(amount) || 0)}`;
}

async function attachStudents(fees) {
  const ids = [...new Set(fees.map((f) => f.studentId).filter(Boolean))];
  if (ids.length === 0) return {};
  const students = await prisma.student.findMany({
    where: { id: { in: ids } },
    select: { id: true, fullName: true, className: true, parentEmail: true, parentName: true },
  });
  return Object.fromEntries(students.map((s) => [s.id, s]));
}

function mapFee(fee, studentMap = {}, includeParentContact = true) {
  const student = studentMap[fee.studentId] || null;
  const balance = fee.amount - (fee.amountPaid || 0);
  return {
    id: fee.id,
    studentId: fee.studentId,
    studentName: student ? student.fullName : null,
    studentClass: student ? student.className : null,
    parentEmail: includeParentContact && student ? student.parentEmail : null,
    parentName: student ? student.parentName : null,
    schoolId: fee.schoolId || null,
    title: fee.title,
    description: fee.description || null,
    amount: fee.amount,
    amountPaid: fee.amountPaid || 0,
    balance: Math.max(0, balance),
    term: mapTerm(fee.term),
    status: mapStatus(fee.status),
    paymentMethod: fee.paymentMethod ? fee.paymentMethod.toLowerCase().replace(/_/g, "-") : null,
    paidBy: fee.paidBy || null,
    dueDate: fee.dueDate ? fee.dueDate.toISOString().split("T")[0] : null,
    paidAt: fee.paidAt ? fee.paidAt.toISOString() : null,
    createdAt: fee.createdAt.toISOString(),
  };
}

function computeStatus(amount, amountPaid, dueDate) {
  if (amountPaid >= amount) return "PAID";
  if (amountPaid > 0) return "PARTIAL";
  if (dueDate && new Date(dueDate) < new Date()) return "OVERDUE";
  return "PENDING";
}

async function getFees(user) {
  let where = {};
  const isParent = user.role === "PARENT";

  if (isParent) {
    const parentEmail = user.email;
    if (!parentEmail) {
      const err = new Error("Parent email not found in token.");
      err.statusCode = 400;
      throw err;
    }
    const linkedStudents = await prisma.student.findMany({
      where: { parentEmail: { equals: parentEmail, mode: "insensitive" } },
      select: { id: true },
    });
    const studentIds = linkedStudents.map((s) => s.id);
    if (studentIds.length === 0) return [];
    where = { studentId: { in: studentIds } };
  }

  const fees = await prisma.fee.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  const studentMap = await attachStudents(fees);
  return fees.map((f) => mapFee(f, studentMap, !isParent));
}

async function getFeesByStudent(studentId, user) {
  const isParent = user.role === "PARENT";
  if (isParent) {
    const parentEmail = user.email;
    const student = await prisma.student.findUnique({ where: { id: studentId } });
    if (!student || !parentEmail || student.parentEmail?.toLowerCase() !== parentEmail.toLowerCase()) {
      const err = new Error("Unauthorized");
      err.statusCode = 403;
      throw err;
    }
  }

  const fees = await prisma.fee.findMany({
    where: { studentId },
    orderBy: { createdAt: "desc" },
  });
  const studentMap = await attachStudents(fees);
  return fees.map((f) => mapFee(f, studentMap, !isParent));
}

async function createFee(data, user) {
  if (user.role === "PARENT") {
    const err = new Error("Parents cannot create fee records.");
    err.statusCode = 403;
    throw err;
  }

  const student = await prisma.student.findUnique({ where: { id: data.studentId } });
  if (!student) {
    const err = new Error("Student not found");
    err.statusCode = 404;
    throw err;
  }

  const dueDate = data.dueDate ? new Date(data.dueDate) : null;
  const status = computeStatus(data.amount, 0, dueDate);

  const fee = await prisma.fee.create({
    data: {
      studentId: data.studentId,
      schoolId: student.schoolId || null,
      title: data.title,
      description: data.description || null,
      amount: data.amount,
      amountPaid: 0,
      term: data.term || "MONTHLY",
      status,
      dueDate,
    },
  });

  // Notify linked parent in real time inside the app
  if (student.parentEmail) {
    const parentUser = await prisma.user.findUnique({
      where: { email: student.parentEmail.toLowerCase() },
      select: { id: true },
    }).catch(() => null);
    if (parentUser) {
      await createNotification({
        userId: parentUser.id,
        role: "PARENT",
        title: `New Fee: ${fee.title}`,
        body: `${formatNPR(fee.amount)} for ${student.fullName}${fee.dueDate ? ` · Due ${fee.dueDate.toISOString().slice(0, 10)}` : ""}`,
        type: "fee",
        link: "fees",
      });
    }
  }

  return mapFee(fee, { [student.id]: student }, true);
}

// Admin/Teacher records an offline payment (cash, cheque, bank/QR transfer)
async function recordPayment(id, data, user) {
  if (user.role === "PARENT") {
    const err = new Error("Parents cannot record offline payments.");
    err.statusCode = 403;
    throw err;
  }

  const existing = await prisma.fee.findUnique({ where: { id } });
  if (!existing) {
    const err = new Error("Fee record not found");
    err.statusCode = 404;
    throw err;
  }

  const newAmountPaid = (existing.amountPaid || 0) + data.amountPaid;
  const status = computeStatus(existing.amount, newAmountPaid, existing.dueDate);
  const paidAt = status === "PAID" ? new Date() : existing.paidAt;

  const updated = await prisma.fee.update({
    where: { id },
    data: {
      amountPaid: newAmountPaid,
      status,
      paidAt,
      paymentMethod: data.paymentMethod || "CASH",
      paidBy: user.name || user.email,
    },
  });

  const studentMap = await attachStudents([updated]);
  return mapFee(updated, studentMap, true);
}

// Parent pays online — blocked in production until live eSewa/Khalti/Fonepay verification is configured
async function payOnline(id, user) {
  const mockPaymentsEnabled =
    process.env.NODE_ENV !== "production" && process.env.ENABLE_MOCK_PAYMENTS === "true";
  if (!mockPaymentsEnabled) {
    const err = new Error(
      "Online payment gateway (eSewa / Khalti / Fonepay) is not configured yet. Please pay via school counter or QR and ask staff to record it."
    );
    err.statusCode = 501;
    throw err;
  }

  const existing = await prisma.fee.findUnique({ where: { id } });
  if (!existing) {
    const err = new Error("Fee record not found");
    err.statusCode = 404;
    throw err;
  }

  const studentMap = await attachStudents([existing]);
  const student = studentMap[existing.studentId];

  if (user.role === "PARENT") {
    const parentEmail = user.email;
    if (!student?.parentEmail || student.parentEmail.toLowerCase() !== parentEmail.toLowerCase()) {
      const err = new Error("Unauthorized");
      err.statusCode = 403;
      throw err;
    }
  }

  if (existing.status === "PAID") {
    const err = new Error("This fee is already fully paid.");
    err.statusCode = 400;
    throw err;
  }

  const updated = await prisma.fee.update({
    where: { id },
    data: {
      amountPaid: existing.amount,
      status: "PAID",
      paidAt: new Date(),
      paymentMethod: "ONLINE",
      paidBy: user.name || user.email,
    },
  });

  return mapFee(updated, studentMap, user.role !== "PARENT");
}

async function sendReminder(id, data, user) {
  if (user.role !== "ADMIN" && user.role !== "TEACHER") {
    const err = new Error("Only admins and teachers can send fee reminders.");
    err.statusCode = 403;
    throw err;
  }

  const fee = await prisma.fee.findUnique({ where: { id } });
  if (!fee) {
    const err = new Error("Fee record not found");
    err.statusCode = 404;
    throw err;
  }

  const studentMap = await attachStudents([fee]);
  const student = studentMap[fee.studentId];
  if (!student?.parentEmail) {
    const err = new Error("No linked parent account found for this student.");
    err.statusCode = 400;
    throw err;
  }

  const balance = Math.max(0, fee.amount - (fee.amountPaid || 0));
  const dueText = fee.dueDate ? ` (Due: ${fee.dueDate.toISOString().slice(0, 10)})` : "";
  const defaultMsg = `Reminder: ${formatNPR(balance)} is outstanding for ${student.fullName} — ${fee.title}${dueText}. Please check Fees in BaalVikas.`;
  const reminderMessage = data.message || defaultMsg;

  const parentUser = await prisma.user.findUnique({
    where: { email: student.parentEmail.toLowerCase() },
    select: { id: true },
  }).catch(() => null);

  if (parentUser) {
    await createNotification({
      userId: parentUser.id,
      role: "PARENT",
      title: `Fee Reminder: ${fee.title}`,
      body: reminderMessage,
      type: "fee",
      link: "fees",
    });
  }

  return {
    sent: true,
    inAppDelivered: Boolean(parentUser),
    studentName: student.fullName,
    message: reminderMessage,
    feeTitle: fee.title,
    balance,
  };
}

async function deleteFee(id, user) {
  if (user.role !== "ADMIN") {
    const err = new Error("Only admins can delete fee records.");
    err.statusCode = 403;
    throw err;
  }

  const existing = await prisma.fee.findUnique({ where: { id } });
  if (!existing) {
    const err = new Error("Fee record not found");
    err.statusCode = 404;
    throw err;
  }

  await prisma.fee.delete({ where: { id } });
}

async function getFeeSummary(user) {
  if (user.role === "PARENT") {
    const err = new Error("Unauthorized");
    err.statusCode = 403;
    throw err;
  }

  const fees = await prisma.fee.findMany({
    select: { amount: true, amountPaid: true, status: true },
  });

  const total = fees.reduce((s, f) => s + f.amount, 0);
  const collected = fees.reduce((s, f) => s + (f.amountPaid || 0), 0);
  const pending = fees.filter((f) => f.status === "PENDING").length;
  const overdue = fees.filter((f) => f.status === "OVERDUE").length;
  const paid = fees.filter((f) => f.status === "PAID").length;
  const partial = fees.filter((f) => f.status === "PARTIAL").length;

  return {
    totalAmount: total,
    collectedAmount: collected,
    outstandingAmount: total - collected,
    counts: { total: fees.length, pending, overdue, paid, partial },
  };
}

module.exports = { getFees, getFeesByStudent, createFee, recordPayment, payOnline, sendReminder, deleteFee, getFeeSummary };
