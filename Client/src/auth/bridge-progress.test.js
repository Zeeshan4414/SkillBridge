import { test } from "node:test";
import assert from "node:assert/strict";
import { loginProgress, registerProgress, bridgePoint } from "./bridge-progress.js";

test("login progress counts only valid fields", () => {
  assert.deepEqual(loginProgress({}), { done: 0, total: 2, ratio: 0 });
  assert.equal(loginProgress({ email: "a@b.co" }).done, 1);
  assert.equal(loginProgress({ email: "bad", password: "x" }).done, 1);
  assert.equal(loginProgress({ email: "a@b.co", password: "x" }).ratio, 1);
  assert.equal(loginProgress({}, true).ratio, 1);
});

test("register progress needs name, valid email, 8+ password", () => {
  assert.equal(registerProgress({ name: "Z", email: "a@b.co", password: "short" }).done, 2);
  assert.equal(registerProgress({ name: "Z", email: "a@b.co", password: "longenough" }).ratio, 1);
});

test("bridge point travels end to end and clamps", () => {
  assert.ok(bridgePoint(0).x < bridgePoint(0.5).x);
  assert.ok(bridgePoint(0.5).x < bridgePoint(1).x);
  assert.ok(bridgePoint(0.5).y < bridgePoint(0).y);
  assert.deepEqual(bridgePoint(2), bridgePoint(1));
  assert.deepEqual(bridgePoint(-1), bridgePoint(0));
  // SVG coordinates: ends sit on the deck, midpoint is the arc top.
  assert.deepEqual(bridgePoint(0), { x: 4, y: 44 });
  assert.deepEqual(bridgePoint(1), { x: 96, y: 44 });
  assert.ok(Math.abs(bridgePoint(0.5).x - 50) < 0.01);
  assert.ok(Math.abs(bridgePoint(0.5).y - 24) < 0.01);
});
