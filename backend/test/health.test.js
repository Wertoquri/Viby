import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/app.js";
test("health endpoint is registered", () => {
  const route = app.router.stack.find((layer) => layer.route?.path === "/api/health");
  assert.ok(route);
});
