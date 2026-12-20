const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT_SECRET environment variable is not set");

const DEMO_AUTH_ENABLED =
  process.env.NODE_ENV !== "production" && process.env.ENABLE_DEMO_AUTH === "true";

const DEMO_PROFILES = {
  admin: { userId: "000000000000000000000000", role: "ADMIN", email: "admin@axion.edu", name: "Admin User" },
  teacher: { userId: "000000000000000000000001", role: "TEACHER", email: "anika@axion.edu", name: "Ms. Anika Roy" },
  parent: { userId: "000000000000000000000002", role: "PARENT", email: "lena@axion.edu", name: "Mrs. Lena Kim" },
};

function verifyToken(token) {
  if (!token) return null;
  if (DEMO_AUTH_ENABLED && token.startsWith("demo-token")) {
    const parts = token.split("-");
    const roleKey = parts[parts.length - 1];
    return DEMO_PROFILES[roleKey] || DEMO_PROFILES.parent;
  }
  return jwt.verify(token, JWT_SECRET);
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized. Missing token." });
  }

  try {
    req.user = verifyToken(authHeader.split(" ")[1]);
    next();
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized. Invalid token." });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden. Insufficient permissions." });
    }
    return next();
  };
}

authMiddleware.verifyToken = verifyToken;
authMiddleware.requireRole = requireRole;
module.exports = authMiddleware;
