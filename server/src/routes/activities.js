const express = require("express");
const { listActivities, createNewActivity } = require("../controllers/activityController");
const { requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", listActivities);
router.post("/", requireRole("ADMIN", "TEACHER"), createNewActivity);

module.exports = router;
