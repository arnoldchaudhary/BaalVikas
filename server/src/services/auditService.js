const prisma = require("../lib/prisma");

// Best-effort audit logger — never blocks or breaks the primary user request.
async function logAudit({ actor, action, targetType, targetId = null, summary }) {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: actor?.userId || "unknown",
        actorName: actor?.name || actor?.email || "Unknown",
        actorRole: actor?.role || "UNKNOWN",
        action,
        targetType,
        targetId: targetId ? String(targetId) : null,
        summary: String(summary || "").slice(0, 300),
      },
    });
  } catch (err) {
    console.warn("[auditService] failed to record audit log:", err.message);
  }
}

module.exports = { logAudit };
