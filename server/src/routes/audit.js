const express = require("express");
const prisma = require("../lib/prisma");
const { requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/audit — latest 100 audit records (ADMIN only)
router.get("/", requireRole("ADMIN"), async (req, res, next) => {
  try {
    const limit = Math.min(200, Math.max(1, parseInt(req.query.limit, 10) || 100));
    const items = await prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
