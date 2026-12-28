const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../lib/prisma");
const { logAudit } = require("../services/auditService");
const { sendAuthCodeEmail } = require("../services/emailService");

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT_SECRET environment variable is not set");

const OTP_TTL_MS = 15 * 60 * 1000;
const OTP_COOLDOWN_MS = 30 * 1000;
const MAX_OTP_ATTEMPTS = 5;

const GENERIC_FORGOT_MSG = "If an account exists for that email, we sent a 6-digit reset code.";
const GENERIC_VERIFY_RESEND_MSG = "If this email needs verification, we sent a new 6-digit code.";

function generateOtp() {
  return crypto.randomInt(0, 1000000).toString().padStart(6, "0");
}

function hashOtp(email, purpose, code) {
  return crypto
    .createHash("sha256")
    .update(`${String(email).toLowerCase()}:${purpose}:${code}:${JWT_SECRET}`)
    .digest("hex");
}

function safeHexEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, "hex"), Buffer.from(b, "hex"));
}

async function issueAuthCode({ user, purpose }) {
  const email = user.email.toLowerCase();
  const now = new Date();

  const recent = await prisma.authCode.findFirst({
    where: {
      email,
      purpose,
      createdAt: { gte: new Date(now.getTime() - OTP_COOLDOWN_MS) },
    },
    orderBy: { createdAt: "desc" },
  });
  if (recent) {
    return { issued: false, reason: "cooldown", delivered: false };
  }

  // Invalidate prior unused codes for this user + purpose
  await prisma.authCode.updateMany({
    where: { userId: user.id, purpose, usedAt: null },
    data: { usedAt: now },
  });

  const code = generateOtp();
  await prisma.authCode.create({
    data: {
      userId: user.id,
      email,
      purpose,
      codeHash: hashOtp(email, purpose, code),
      expiresAt: new Date(now.getTime() + OTP_TTL_MS),
    },
  });

  const delivery = await sendAuthCodeEmail({ to: email, name: user.name, code, purpose });
  return { issued: true, ...delivery };
}

async function consumeAuthCode({ email, purpose, code }) {
  const normalized = String(email).trim().toLowerCase();
  const record = await prisma.authCode.findFirst({
    where: { email: normalized, purpose, usedAt: null },
    orderBy: { createdAt: "desc" },
  });

  if (!record) {
    return { ok: false, status: 400, error: "Invalid or expired code. Please request a new one." };
  }
  if (record.expiresAt < new Date()) {
    await prisma.authCode.update({ where: { id: record.id }, data: { usedAt: new Date() } });
    return { ok: false, status: 400, error: "This code has expired. Please request a new one." };
  }
  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    return { ok: false, status: 429, error: "Too many incorrect attempts. Please request a new code." };
  }

  const expectedHash = hashOtp(normalized, purpose, String(code).trim());
  if (!safeHexEqual(record.codeHash, expectedHash)) {
    await prisma.authCode.update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } },
    });
    return { ok: false, status: 400, error: "Invalid code. Please check your email and try again." };
  }

  await prisma.authCode.update({ where: { id: record.id }, data: { usedAt: new Date() } });
  return { ok: true, userId: record.userId };
}

async function register(req, res, next) {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required." });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: "Password must be at least 8 characters." });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "User with this email already exists." });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Public self-registration is strictly restricted to PARENT role
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: "PARENT",
        emailVerified: false,
      },
    });

    const mail = await issueAuthCode({ user: newUser, purpose: "VERIFY_EMAIL" });

    res.status(201).json({
      message: mail.delivered
        ? "Account created! Check your email for your 6-digit verification code."
        : "Account created! Email delivery is not configured yet — you can sign in and verify later.",
      requiresVerification: true,
      emailSent: Boolean(mail.delivered),
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        emailVerified: false,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.passwordHash) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        emailVerified: Boolean(user.emailVerified),
      },
    });
  } catch (error) {
    next(error);
  }
}

async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    if (newPassword === currentPassword) {
      return res.status(400).json({ error: "New password must be different from your current password." });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { id: true, email: true, role: true, name: true, passwordHash: true },
    });
    if (!user || !user.passwordHash) {
      return res.status(404).json({ error: "Account not found." });
    }

    const matches = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!matches) {
      return res.status(401).json({ error: "Current password is incorrect." });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);
    await prisma.user.update({ where: { id: user.id }, data: { passwordHash } });

    await logAudit({
      actor: req.user,
      action: "PASSWORD_CHANGED",
      targetType: "User",
      targetId: user.id,
      summary: `${user.name} (${user.role}) changed their password`,
    });

    res.json({ message: "Password updated successfully." });
  } catch (error) {
    next(error);
  }
}

async function forgotPassword(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, name: true, passwordHash: true },
    });
    if (user && user.passwordHash) {
      await issueAuthCode({ user, purpose: "RESET_PASSWORD" });
    }
    // OWASP anti-enumeration: always respond identically
    res.json({ message: GENERIC_FORGOT_MSG });
  } catch (error) {
    next(error);
  }
}

async function resetPassword(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase();
    const { code, newPassword } = req.body;

    const check = await consumeAuthCode({ email, purpose: "RESET_PASSWORD", code });
    if (!check.ok) {
      return res.status(check.status).json({ error: check.error });
    }

    const user = await prisma.user.findUnique({
      where: { id: check.userId },
      select: { id: true, name: true, email: true, role: true },
    });
    if (!user) {
      return res.status(400).json({ error: "Invalid or expired code. Please request a new one." });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash, emailVerified: true, emailVerifiedAt: new Date() },
    });

    // Also clear any pending verification codes since email ownership is proven
    await prisma.authCode.updateMany({
      where: { userId: user.id, purpose: "VERIFY_EMAIL", usedAt: null },
      data: { usedAt: new Date() },
    });

    await logAudit({
      actor: { userId: user.id, name: user.name, email: user.email, role: user.role },
      action: "PASSWORD_RESET",
      targetType: "User",
      targetId: user.id,
      summary: `${user.name} (${user.role}) reset their password via email code`,
    });

    res.json({ message: "Password reset successfully. You can now sign in." });
  } catch (error) {
    next(error);
  }
}

async function verifyEmail(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase();
    const { code } = req.body;

    const check = await consumeAuthCode({ email, purpose: "VERIFY_EMAIL", code });
    if (!check.ok) {
      return res.status(check.status).json({ error: check.error });
    }

    const user = await prisma.user.update({
      where: { id: check.userId },
      data: { emailVerified: true, emailVerifiedAt: new Date() },
      select: { id: true, name: true, email: true, role: true, emailVerified: true },
    });

    await logAudit({
      actor: { userId: user.id, name: user.name, email: user.email, role: user.role },
      action: "EMAIL_VERIFIED",
      targetType: "User",
      targetId: user.id,
      summary: `${user.name} (${user.role}) verified their email`,
    });

    res.json({ message: "Email verified successfully.", emailVerified: true });
  } catch (error) {
    next(error);
  }
}

async function resendVerification(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, name: true, emailVerified: true },
    });
    if (user && !user.emailVerified) {
      await issueAuthCode({ user, purpose: "VERIFY_EMAIL" });
    }
    res.json({ message: GENERIC_VERIFY_RESEND_MSG });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login,
  changePassword,
  forgotPassword,
  resetPassword,
  verifyEmail,
  resendVerification,
  _helpers: { generateOtp, hashOtp, safeHexEqual, OTP_TTL_MS, MAX_OTP_ATTEMPTS },
};
