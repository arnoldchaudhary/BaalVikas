const express = require("express");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const { register, login } = require("../controllers/authController");
const { validate } = require("../middleware/validate");

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: "Too many authentication attempts. Please try again in 15 minutes." },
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

router.post("/register", authLimiter, validate(registerSchema, "body"), register);
router.post("/login", authLimiter, validate(loginSchema, "body"), login);

module.exports = router;
