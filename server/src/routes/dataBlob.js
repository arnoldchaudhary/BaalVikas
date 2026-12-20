const express = require("express");
const { listAllBlobs, getBlobByKey, putBlob, removeBlob } = require("../controllers/dataBlobController");
const { requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", requireRole("ADMIN", "TEACHER"), listAllBlobs);
router.get("/:key", getBlobByKey);
router.put("/:key", requireRole("ADMIN", "TEACHER"), putBlob);
router.delete("/:key", requireRole("ADMIN"), removeBlob);

module.exports = router;
