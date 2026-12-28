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

// 7. Validate payOnline fails closed with 501 in production even when ENABLE_MOCK_PAYMENTS=true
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

  console.log("PASS: RBAC, demo-token lock, PWA manifest, Prisma models, routes, SEED_PASSWORD, password route, and payOnline 501 guard verified.");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
