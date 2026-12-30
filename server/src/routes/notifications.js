const express = require("express");
const { z } = require("zod");
const ctrl = require("../controllers/notificationController");
const { requireRole } = require("../middleware/authMiddleware");
const { validate } = require("../middleware/validate");

const idParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "id must be a valid MongoDB ObjectId"),
});

const router = express.Router();

router.get("/", ctrl.getMyNotifications);
router.post("/test", requireRole("ADMIN", "TEACHER"), ctrl.sendTestNotification);
router.post("/announce", requireRole("ADMIN", "TEACHER"), ctrl.sendAnnouncement);
router.patch("/:id/read", validate(idParamSchema, "params"), ctrl.markRead);
router.post("/read-all", ctrl.markAllRead);
router.delete("/clear-read", ctrl.clearAllRead);
router.delete("/:id", validate(idParamSchema, "params"), ctrl.deleteOne);

module.exports = router;
