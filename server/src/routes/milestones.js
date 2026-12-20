const express = require("express");
const { z } = require("zod");
const prisma = require("../lib/prisma");
const { requireRole } = require("../middleware/authMiddleware");
const { validate } = require("../middleware/validate");
const { logAudit } = require("../services/auditService");

const router = express.Router();

const studentParamSchema = z.object({
  studentId: z.string().regex(/^[0-9a-fA-F]{24}$/, "studentId must be a valid MongoDB ObjectId"),
});

const milestoneBodySchema = z.object({
  area: z.enum(["Practical Life", "Sensorial", "Language", "Math", "Culture"]),
  skill: z.string().trim().min(2).max(120),
  status: z.enum(["INTRODUCED", "PRACTICING", "MASTERED"]),
  note: z.string().max(300).optional(),
});

// GET /api/milestones/:studentId — staff or linked parent only
router.get("/:studentId", validate(studentParamSchema, "params"), async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      select: { id: true, parentEmail: true },
    });
    if (!student) return res.status(404).json({ error: "Student not found" });

    if (
      req.user.role === "PARENT" &&
      (!req.user.email || student.parentEmail?.toLowerCase() !== req.user.email.toLowerCase())
    ) {
      return res.status(403).json({ error: "Forbidden. You can only view your own child's milestones." });
    }

    const items = await prisma.montessoriMilestone.findMany({
      where: { studentId },
      orderBy: [{ area: "asc" }, { updatedAt: "desc" }],
    });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

// PUT /api/milestones/:studentId — ADMIN or TEACHER records/updates a Montessori milestone
router.put(
  "/:studentId",
  requireRole("ADMIN", "TEACHER"),
  validate(studentParamSchema, "params"),
  validate(milestoneBodySchema, "body"),
  async (req, res, next) => {
    try {
      const { studentId } = req.params;
      const student = await prisma.student.findUnique({
        where: { id: studentId },
        select: { id: true, fullName: true },
      });
      if (!student) return res.status(404).json({ error: "Student not found" });

      const { area, skill, status, note } = req.body;
      const item = await prisma.montessoriMilestone.upsert({
        where: { studentId_area_skill: { studentId, area, skill } },
        create: {
          studentId,
          area,
          skill,
          status,
          note: note || null,
          updatedBy: req.user.name || req.user.email || req.user.role,
        },
        update: {
          status,
          note: note ?? null,
          updatedBy: req.user.name || req.user.email || req.user.role,
        },
      });

      await logAudit({
        actor: req.user,
        action: "MILESTONE_UPDATED",
        targetType: "Milestone",
        targetId: studentId,
        summary: `${student.fullName} — ${area}: ${skill} -> ${status}`,
      });

      res.json({ item });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
