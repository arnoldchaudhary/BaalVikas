const express = require("express");
const {
  listByDate,
  listByStudent,
  markAttendance,
  monthlyReport,
  weeklyReport,
} = require("../controllers/attendanceController");
const { z } = require("zod");
const { requireRole } = require("../middleware/authMiddleware");
const { validate } = require("../middleware/validate");

const studentParamSchema = z.object({
  studentId: z.string().regex(/^[0-9a-fA-F]{24}$/, "studentId must be a valid MongoDB ObjectId"),
});

const router = express.Router();

// GET /api/attendance?date=YYYY-MM-DD  — get all records for a date (parents scoped in service)
router.get("/", listByDate);

// GET /api/attendance/report?month=YYYY-MM  — monthly report (admin/teacher)
router.get("/report", requireRole("ADMIN", "TEACHER"), monthlyReport);

// GET /api/attendance/weekly?weekStart=YYYY-MM-DD  — weekly report (admin/teacher)
router.get("/weekly", requireRole("ADMIN", "TEACHER"), weeklyReport);

// GET /api/attendance/student/:studentId?from=YYYY-MM-DD&to=YYYY-MM-DD
router.get("/student/:studentId", validate(studentParamSchema, "params"), listByStudent);

// POST /api/attendance  — save/upsert attendance for a day (admin/teacher)
router.post("/", requireRole("ADMIN", "TEACHER"), markAttendance);

module.exports = router;
