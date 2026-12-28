const express = require("express");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const {
  register,
  login,
  changePassword,
  forgotPassword,
  resetPassword,
  verifyEmail,
  resendVerification,
} = require("../controllers/authController");
const { validate } = require("../middleware/validate");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: "Too many authentication attempts. Please try again in 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: "Too many verification attempts. Please wait 15 minutes and try again." },
  standardHeaders: true,
  legacyHeaders: false,
});

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().toLowerCase().email("Valid email is required"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Valid email is required"),
  password: z.string().min(1, "Password is required").max(128),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required").max(128),
  newPassword: z.string().min(8, "New password must be at least 8 characters").max(128),
});

const emailOnlySchema = z.object({
  email: z.string().trim().toLowerCase().email("Valid email is required"),
});

const otpCodeField = z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit code");

const verifyEmailSchema = z.object({
  email: z.string().trim().toLowerCase().email("Valid email is required"),
  code: otpCodeField,
});

const resetPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email("Valid email is required"),
  code: otpCodeField,
  newPassword: z.string().min(8, "New password must be at least 8 characters").max(128),
});

router.post("/register", authLimiter, validate(registerSchema, "body"), register);
router.post("/login", authLimiter, validate(loginSchema, "body"), login);
router.patch("/password", authLimiter, authMiddleware, validate(changePasswordSchema, "body"), changePassword);
router.post("/forgot-password", otpLimiter, validate(emailOnlySchema, "body"), forgotPassword);
router.post("/reset-password", otpLimiter, validate(resetPasswordSchema, "body"), resetPassword);
router.post("/verify-email", otpLimiter, validate(verifyEmailSchema, "body"), verifyEmail);
router.post("/resend-verification", otpLimiter, validate(emailOnlySchema, "body"), resendVerification);

module.exports = router;
