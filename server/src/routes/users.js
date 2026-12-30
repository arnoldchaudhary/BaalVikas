const express = require("express");
const { z } = require("zod");
const prisma = require("../lib/prisma");
const { validate } = require("../middleware/validate");

const idParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "id must be a valid MongoDB ObjectId"),
});

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ error: "Only admins can manage users" });
    }
    const roleFilter = req.query.role;
    const where = roleFilter
      ? { role: roleFilter.toUpperCase() === "PARENT" ? "PARENT" : roleFilter.toUpperCase() === "TEACHER" ? "TEACHER" : { in: ["TEACHER", "PARENT"] } }
      : { role: { in: ["TEACHER", "PARENT"] } };
    const users = await prisma.user.findMany({
      where,
      select: { id: true, name: true, email: true, role: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });
    res.json({ users });
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", validate(idParamSchema, "params"), async (req, res, next) => {
  try {
    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ error: "Only admins can delete users" });
    }
    const user = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    if (user.role === "ADMIN") {
      return res.status(403).json({ error: "Cannot delete admin accounts" });
    }
    if (user.id === req.user.userId) {
      return res.status(403).json({ error: "Cannot delete your own account" });
    }
    await prisma.user.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: `${user.name} (${user.role.toLowerCase()}) removed` });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
