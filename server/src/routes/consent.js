const express = require("express");
const { z } = require("zod");
const prisma = require("../lib/prisma");
const { validate } = require("../middleware/validate");
const { logAudit } = require("../services/auditService");

const router = express.Router();

const studentParamSchema = z.object({
  studentId: z.string().regex(/^[0-9a-fA-F]{24}$/, "studentId must be a valid MongoDB ObjectId"),
});

const consentBodySchema = z.object({
  photoConsent: z.boolean(),
  cctvConsent: z.boolean(),
  aiConsent: z.boolean(),
  note: z.string().max(300).optional(),
});

async function assertCanAccessStudent(studentId, user) {
  const student = await prisma.student.findUnique({
    where: { id: studentId },
    select: { id: true, fullName: true, parentEmail: true },
  });
  if (!student) {
    const err = new Error("Student not found");
    err.statusCode = 404;
    throw err;
  }
  if (
    user.role === "PARENT" &&
    (!user.email || student.parentEmail?.toLowerCase() !== user.email.toLowerCase())
  ) {
    const err = new Error("Forbidden. You can only manage consent for your own child.");
    err.statusCode = 403;
    throw err;
  }
  return student;
}

// GET /api/consent — staff view all, parents view only their linked child(ren)
router.get("/", async (req, res, next) => {
  try {
    let where = {};
    if (req.user.role === "PARENT") {
      if (!req.user.email) return res.json({ items: [] });
      const linked = await prisma.student.findMany({
        where: { parentEmail: { equals: req.user.email, mode: "insensitive" } },
        select: { id: true },
      });
      const ids = linked.map((s) => s.id);
      if (ids.length === 0) return res.json({ items: [] });
      where = { studentId: { in: ids } };
    }
    const items = await prisma.consentRecord.findMany({ where, orderBy: { updatedAt: "desc" } });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

// PUT /api/consent/:studentId — ADMIN or linked PARENT records explicit opt-in consent
router.put(
  "/:studentId",
  validate(studentParamSchema, "params"),
  validate(consentBodySchema, "body"),
  async (req, res, next) => {
    try {
      if (req.user.role === "TEACHER") {
        return res.status(403).json({ error: "Only parents or admins can update consent records." });
      }
      const { studentId } = req.params;
      const student = await assertCanAccessStudent(studentId, req.user);
      const { photoConsent, cctvConsent, aiConsent, note } = req.body;

      const record = await prisma.consentRecord.upsert({
        where: { studentId },
        create: {
          studentId,
          photoConsent,
          cctvConsent,
          aiConsent,
          note: note || null,
          updatedById: req.user.userId,
          updatedBy: req.user.name || req.user.email || req.user.role,
        },
        update: {
          photoConsent,
          cctvConsent,
          aiConsent,
          note: note ?? null,
          updatedById: req.user.userId,
          updatedBy: req.user.name || req.user.email || req.user.role,
        },
      });

      await logAudit({
        actor: req.user,
        action: "CONSENT_UPDATED",
        targetType: "Consent",
        targetId: studentId,
        summary: `Updated consent for ${student.fullName} (photo=${photoConsent}, cctv=${cctvConsent}, ai=${aiConsent})`,
      });

      res.json({ item: record });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
