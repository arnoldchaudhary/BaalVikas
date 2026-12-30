const express = require("express");
const { z } = require("zod");
const { listMessages, createChatMessage, listEligibleUsers, createNewThread, markRead, markAllRead } = require("../controllers/messageController");
const { validate } = require("../middleware/validate");
const { postChatSchema, messageParamSchema } = require("../validators/messageValidators");
const prisma = require("../lib/prisma");

const router = express.Router();

const chatParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "id must be a valid MongoDB ObjectId"),
  chatIdx: z.string().regex(/^([0-9]+|[0-9a-fA-F]{24})$/, "Invalid message identifier"),
});

function getUserMatchIds(user) {
  const ids = [user?.userId].filter(Boolean);
  if (user?.email) ids.push(user.email.replace(/[^a-z0-9]/gi, "_"));
  return ids;
}

function isThreadParticipant(thread, user) {
  if (user?.role === "ADMIN") return true;
  const mine = getUserMatchIds(user);
  return Array.isArray(thread?.participantIds) && thread.participantIds.some((pid) => mine.includes(pid));
}

router.get("/users", listEligibleUsers);
router.post("/new", createNewThread);
router.post("/read-all", markAllRead);

router.get("/", listMessages);
router.post("/:id/chat", validate(messageParamSchema, "params"), validate(postChatSchema), createChatMessage);
router.patch("/:id/read", validate(messageParamSchema, "params"), markRead);

router.delete("/:id", validate(messageParamSchema, "params"), async (req, res, next) => {
  try {
    const thread = await prisma.messageThread.findUnique({ where: { id: req.params.id } });
    if (!thread) return res.status(404).json({ error: "Thread not found" });
    if (!isThreadParticipant(thread, req.user)) {
      return res.status(403).json({ error: "Forbidden. You cannot delete this conversation." });
    }
    await prisma.messageChat.deleteMany({ where: { threadId: req.params.id } });
    await prisma.messageThread.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

async function findChatByThreadAndIdx(threadId, chatIdx) {
  // Always scope lookup by threadId to prevent cross-thread IDOR
  if (/^[0-9]+$/.test(chatIdx)) {
    const chats = await prisma.messageChat.findMany({
      where: { threadId },
      orderBy: { createdAt: "asc" },
      skip: parseInt(chatIdx, 10),
      take: 1,
    });
    return chats[0] || null;
  }
  return prisma.messageChat.findFirst({ where: { id: chatIdx, threadId } });
}

router.delete("/:id/chat/:chatIdx", validate(chatParamSchema, "params"), async (req, res, next) => {
  try {
    const thread = await prisma.messageThread.findUnique({ where: { id: req.params.id } });
    if (!thread) return res.status(404).json({ error: "Thread not found" });
    if (!isThreadParticipant(thread, req.user)) {
      return res.status(403).json({ error: "Forbidden." });
    }
    const chat = await findChatByThreadAndIdx(req.params.id, req.params.chatIdx);
    if (!chat) return res.status(404).json({ error: "Message not found" });
    if (req.user.role !== "ADMIN" && !getUserMatchIds(req.user).includes(chat.senderId)) {
      return res.status(403).json({ error: "You can only delete your own messages." });
    }
    await prisma.messageChat.delete({ where: { id: chat.id } });
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.patch(
  "/:id/chat/:chatIdx",
  validate(chatParamSchema, "params"),
  validate(postChatSchema, "body"),
  async (req, res, next) => {
    try {
      const thread = await prisma.messageThread.findUnique({ where: { id: req.params.id } });
      if (!thread) return res.status(404).json({ error: "Thread not found" });
      if (!isThreadParticipant(thread, req.user)) {
        return res.status(403).json({ error: "Forbidden." });
      }
      const chat = await findChatByThreadAndIdx(req.params.id, req.params.chatIdx);
      if (!chat) return res.status(404).json({ error: "Message not found" });
      if (req.user.role !== "ADMIN" && !getUserMatchIds(req.user).includes(chat.senderId)) {
        return res.status(403).json({ error: "You can only edit your own messages." });
      }
      const updated = await prisma.messageChat.update({
        where: { id: chat.id },
        data: { text: req.body.text },
      });
      res.json({ item: updated });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
