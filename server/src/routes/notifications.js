const express = require("express");
const ctrl = require("../controllers/notificationController");
const { requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", ctrl.getMyNotifications);
router.post("/test", requireRole("ADMIN", "TEACHER"), ctrl.sendTestNotification);
router.post("/announce", requireRole("ADMIN", "TEACHER"), ctrl.sendAnnouncement);
router.patch("/:id/read", ctrl.markRead);
router.post("/read-all", ctrl.markAllRead);
router.delete("/clear-read", ctrl.clearAllRead);
router.delete("/:id", ctrl.deleteOne);

module.exports = router;
