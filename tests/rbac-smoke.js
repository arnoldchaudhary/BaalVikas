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

console.log("PASS: RBAC middleware, production demo-token lock, and PWA manifest verified.");
