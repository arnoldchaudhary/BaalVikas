const { z } = require("zod");

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const feeParamSchema = z.object({
  id: z.string().regex(objectIdRegex, "id must be a valid MongoDB ObjectId"),
});

const studentParamSchema = z.object({
  studentId: z.string().regex(objectIdRegex, "studentId must be a valid MongoDB ObjectId"),
});

const createFeeSchema = z.object({
  studentId: z.string().regex(objectIdRegex, "studentId must be a valid MongoDB ObjectId"),
  title: z.string().trim().min(1, "Title is required").max(120),
  description: z.string().trim().max(500).optional(),
  amount: z.number().positive("Amount must be positive").max(10_000_000),
  term: z.enum(["MONTHLY", "QUARTERLY", "ANNUAL", "ONE_TIME"]).optional(),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "dueDate must be YYYY-MM-DD").optional(),
});

const recordPaymentSchema = z.object({
  amountPaid: z.number().positive("Payment amount must be positive").max(10_000_000),
  paymentMethod: z.enum(["CASH", "BANK_TRANSFER", "CHEQUE", "ONLINE"]).optional(),
  note: z.string().trim().max(500).optional(),
});

const sendReminderSchema = z.object({
  message: z.string().trim().max(500).optional(),
});

module.exports = {
  feeParamSchema,
  studentParamSchema,
  createFeeSchema,
  recordPaymentSchema,
  sendReminderSchema,
};
