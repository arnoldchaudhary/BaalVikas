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

console.log("PASS: RBAC middleware, production demo-token lock, PWA manifest, Prisma models, and mounted routes verified.");
