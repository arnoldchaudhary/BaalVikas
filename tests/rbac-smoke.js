const assert = require("assert");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

// 1. Validate authMiddleware RBAC & production demo-token lock
process.env.JWT_SECRET = "test-secret-key-for-unit-check-only";
process.env.NODE_ENV = "production";
process.env.ENABLE_DEMO_AUTH = "true";

const auth = require(path.join(root, "server/src/middleware/authMiddleware.js"));

const runRole = (roles, user) => {
  let code = 200;
  let called = false;
  auth.requireRole(...roles)(
    { user },
    { status: (c) => { code = c; return { json: () => {} }; } },
    () => { called = true; }
  );
  return { code, called };
};

assert.deepStrictEqual(runRole(["ADMIN", "TEACHER"], { role: "PARENT" }), { code: 403, called: false });
assert.deepStrictEqual(runRole(["ADMIN", "TEACHER"], { role: "TEACHER" }), { code: 200, called: true });
assert.deepStrictEqual(runRole(["ADMIN", "TEACHER"], { role: "ADMIN" }), { code: 200, called: true });
assert.deepStrictEqual(runRole(["ADMIN"], { role: "TEACHER" }), { code: 403, called: false });
assert.deepStrictEqual(runRole(["ADMIN"], undefined), { code: 403, called: false });
assert.throws(() => auth.verifyToken("demo-token-admin"), "demo-token MUST fail in production");

// 2. Validate PWA manifest JSON
const manifest = JSON.parse(fs.readFileSync(path.join(root, "client/public/manifest.webmanifest"), "utf8"));
assert.strictEqual(manifest.short_name, "BaalVikas");
assert.strictEqual(manifest.display, "standalone");
assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);

// 3. Validate new Prisma models exist
const schema = fs.readFileSync(path.join(root, "server/prisma/schema.prisma"), "utf8");
for (const model of ["model ConsentRecord", "model AuditLog", "model MontessoriMilestone", "enum MilestoneStatus"]) {
  assert.ok(schema.includes(model), `Missing ${model} in schema.prisma`);
}

// 4. Validate new routes are mounted in routes/index.js
const indexRoutes = fs.readFileSync(path.join(root, "server/src/routes/index.js"), "utf8");
for (const route of ["/api/audit", "/api/consent", "/api/milestones"]) {
  assert.ok(indexRoutes.includes(route), `Missing mounted route ${route}`);
}

// 5. Validate seed scripts require SEED_PASSWORD (no hardcoded default password)
for (const seedRel of ["server/prisma/seed.js", "server/seed-users.js"]) {
  const src = fs.readFileSync(path.join(root, seedRel), "utf8");
  assert.ok(!/password123/i.test(src), `${seedRel} must not contain hardcoded password123`);
  assert.ok(src.includes("SEED_PASSWORD"), `${seedRel} must read SEED_PASSWORD from env`);
}

// 6. Validate /api/auth/password route is protected with authMiddleware
const authRoutes = fs.readFileSync(path.join(root, "server/src/routes/auth.js"), "utf8");
assert.ok(
  /router\.patch\(\s*["']\/password["'][^)]*authMiddleware/.test(authRoutes),
  'PATCH /api/auth/password must require authMiddleware'
);

// 7. Validate AuthCode model & OTP helpers/routes
assert.ok(schema.includes("model AuthCode"), "Missing AuthCode model in schema.prisma");
assert.ok(schema.includes("enum AuthCodePurpose"), "Missing AuthCodePurpose enum in schema.prisma");
assert.ok(schema.includes("emailVerified"), "Missing emailVerified field on User");
for (const ep of ["/forgot-password", "/reset-password", "/verify-email", "/resend-verification"]) {
  assert.ok(authRoutes.includes(`"${ep}"`), `Missing auth route ${ep}`);
}
const { _helpers } = require(path.join(root, "server/src/controllers/authController.js"));
const otp = _helpers.generateOtp();
assert.ok(/^\d{6}$/.test(otp), "OTP must be 6 digits");
const h1 = _helpers.hashOtp("Parent@Example.com", "VERIFY_EMAIL", otp);
const h2 = _helpers.hashOtp("parent@example.com", "VERIFY_EMAIL", otp);
const h3 = _helpers.hashOtp("parent@example.com", "RESET_PASSWORD", otp);
assert.strictEqual(h1, h2, "OTP hash must normalize email casing");
assert.notStrictEqual(h2, h3, "OTP hash must bind purpose to prevent cross-purpose replay");
assert.strictEqual(_helpers.safeHexEqual(h1, h2), true);
assert.strictEqual(_helpers.safeHexEqual(h1, h3), false);

const { buildCodeTemplate } = require(path.join(root, "server/src/services/emailService.js"));
const tpl = buildCodeTemplate({ name: "<script>alert(1)</script>", code: "123456", purpose: "RESET_PASSWORD" });
assert.ok(!tpl.html.includes("<script>"), "Email template must HTML-escape user names");
assert.ok(tpl.html.includes("123456"), "Email template must include code");

// 8. Validate multi-origin CORS parsing in both app.js and socket.js (for custom domain + vercel.app)
for (const rel of ["server/src/app.js", "server/src/socket.js"]) {
  const src = fs.readFileSync(path.join(root, rel), "utf8");
  assert.ok(src.includes('.split(",")') && src.includes(".trim()"), `${rel} must split and trim comma-separated CORS_ORIGIN`);
}

// 9. Validate audit bug-fix regressions (fees overpayment/payments, IDOR, notifyParent, socket relay, blobs)
const feeSvcSrc = fs.readFileSync(path.join(root, "server/src/services/feeService.js"), "utf8");
assert.ok(feeSvcSrc.includes("Payment exceeds remaining balance"), "feeService must block overpayment");
assert.ok(feeSvcSrc.includes("payments: Array.isArray(fee.payments)"), "feeService must expose payment history");

const complaintSvcSrc = fs.readFileSync(path.join(root, "server/src/services/complaintService.js"), "utf8");
assert.ok(complaintSvcSrc.includes("found.filedByUserId !== user.userId"), "escalateComplaint must check owner");

const notifSvcSrc = fs.readFileSync(path.join(root, "server/src/services/notificationService.js"), "utf8");
assert.ok(!notifSvcSrc.includes("chats: { create"), "notifyParent must not use invalid nested chats relation");

const socketSrc = fs.readFileSync(path.join(root, "server/src/socket.js"), "utf8");
assert.ok(!socketSrc.includes('socket.on("send_message"'), "socket.js must not blindly relay unverified send_message");

const blobCtrlSrc = fs.readFileSync(path.join(root, "server/src/controllers/dataBlobController.js"), "utf8");
for (const key of ["axion_announcements", "axion_class_list", "axion_teacher_classrooms", "axion_behaviour_entries", "axion_attendance"]) {
  assert.ok(blobCtrlSrc.includes(`"${key}"`), `dataBlobController missing empty-default key ${key}`);
}

const feesRouteSrc = fs.readFileSync(path.join(root, "server/src/routes/fees.js"), "utf8");
assert.ok(feesRouteSrc.includes("studentParamSchema"), "fees route must validate :studentId ObjectId");

// 10. Validate payOnline fails closed with 501 in production even when ENABLE_MOCK_PAYMENTS=true
process.env.ENABLE_MOCK_PAYMENTS = "true";
const feeService = require(path.join(root, "server/src/services/feeService.js"));

(async () => {
  let caught = null;
  try {
    await feeService.payOnline("000000000000000000000000", { userId: "u1", role: "PARENT" });
  } catch (err) {
    caught = err;
  }
  assert.ok(caught, "payOnline MUST throw in production");
  assert.strictEqual(caught.statusCode, 501, "payOnline MUST return 501 in production");

  console.log("PASS: RBAC, demo-token lock, PWA manifest, Prisma models, routes, SEED_PASSWORD, OTP auth, email escaping, and payOnline 501 guard verified.");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
