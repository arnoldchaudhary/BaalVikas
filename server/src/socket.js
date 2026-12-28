const { Server } = require("socket.io");
const { verifyToken } = require("./middleware/authMiddleware");

let io = null;

function setupSocket(server) {
  const corsRaw = (process.env.CORS_ORIGIN || "*").trim();
  const corsOrigin = corsRaw === "*" ? "*" : corsRaw.split(",").map((s) => s.trim()).filter(Boolean);
  io = new Server(server, {
    cors: { origin: corsOrigin, methods: ["GET", "POST"] },
  });

  io.use((socket, next) => {
    const raw = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.replace(/^Bearer\s+/i, "");
    try {
      const user = verifyToken(raw);
      if (!user?.userId) return next(new Error("Unauthorized"));
      socket.userId = user.userId;
      socket.userRole = user.role;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    // Only join the authenticated user's own room (prevents room eavesdropping)
    socket.join(socket.userId);
    console.log("Socket connected:", socket.id, "user:", socket.userId);

    socket.on("send_message", (data = {}) => {
      const { recipientIds, threadId, message } = data;
      const ids = Array.isArray(recipientIds) ? recipientIds : recipientIds ? [recipientIds] : [];
      for (const id of ids) {
        if (id && id !== socket.userId) {
          io.to(id).emit("new_message", {
            threadId,
            message,
            from: socket.userId,
          });
        }
      }
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });

  return io;
}

function getIO() {
  return io;
}

module.exports = { setupSocket, getIO };
