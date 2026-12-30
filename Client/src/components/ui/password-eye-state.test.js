import assert from "node:assert/strict";
import test from "node:test";
import { EYE_VISUALS, getPasswordEyeState } from "./password-eye-state.js";

test("hidden password is always the closed eye with slash", () => {
  assert.equal(getPasswordEyeState({ show: false }), "closed");
  assert.equal(EYE_VISUALS.closed.slash, 1);
  assert.equal(EYE_VISUALS.closed.pupilOpacity, 0);
});

test("shown password is always the open eye without slash", () => {
  assert.equal(getPasswordEyeState({ show: true }), "open");
  assert.equal(EYE_VISUALS.open.slash, 0);
  assert.equal(EYE_VISUALS.open.pupilOpacity, 1);
  assert.equal(EYE_VISUALS.open.pupilScaleY, 1);
});

test("success overrides both and shows the check", () => {
  assert.equal(getPasswordEyeState({ show: false, success: true }), "success");
  assert.equal(getPasswordEyeState({ show: true, success: true }), "success");
  assert.equal(EYE_VISUALS.success.check, 1);
  assert.equal(EYE_VISUALS.success.slash, 0);
});

test("toggling is reversible with no stuck state", () => {
  let show = false;
  const seen = [];
  for (let i = 0; i < 6; i += 1) {
    seen.push(getPasswordEyeState({ show }));
    show = !show;
  }
  assert.deepEqual(seen, ["closed", "open", "closed", "open", "closed", "open"]);
});
