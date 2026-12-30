import assert from "node:assert/strict";
import test from "node:test";
import { EYE_VISUALS, getPasswordEyeState } from "./password-eye-state.js";

test("hidden password is always the closed eyelid, no slash", () => {
  assert.equal(getPasswordEyeState({ show: false }), "closed");
  assert.equal(EYE_VISUALS.closed.lid, "closed");
  assert.equal("slash" in EYE_VISUALS.closed, false);
  assert.equal(EYE_VISUALS.closed.pupilOpacity, 0);
});

test("shown password is always the open eyelid", () => {
  assert.equal(getPasswordEyeState({ show: true }), "open");
  assert.equal(EYE_VISUALS.open.lid, "open");
  assert.equal(EYE_VISUALS.open.pupilOpacity, 1);
  assert.equal(EYE_VISUALS.open.pupilScaleY, 1);
});

test("success overrides both and shows the check", () => {
  assert.equal(getPasswordEyeState({ show: false, success: true }), "success");
  assert.equal(getPasswordEyeState({ show: true, success: true }), "success");
  assert.equal(EYE_VISUALS.success.check, 1);
  assert.equal(EYE_VISUALS.success.lid, "open");
});

test("eyelashes are present in every state and morph with the lid", () => {
  for (const state of ["closed", "open", "success"]) {
    assert.equal(EYE_VISUALS[state].lashes.length, 3);
    for (const d of EYE_VISUALS[state].lashes) assert.match(d, /^M[\d.]+ [\d.]+ Q/);
  }
  // Closed lashes sweep below the lid line, open lashes rise above it.
  assert.notDeepEqual(EYE_VISUALS.closed.lashes, EYE_VISUALS.open.lashes);
  assert.deepEqual(EYE_VISUALS.success.lashes, EYE_VISUALS.open.lashes);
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
