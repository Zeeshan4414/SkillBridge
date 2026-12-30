// Pure form-progress logic for the Cross the Bridge auth scene.
// Progress reflects real field validity only — never fake completion.
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function loginProgress({ email = "", password = "" } = {}, success = false) {
  if (success) return { done: 2, total: 2, ratio: 1 };
  const done = (EMAIL_PATTERN.test(email.trim()) ? 1 : 0) + (password.length > 0 ? 1 : 0);
  return { done, total: 2, ratio: done / 2 };
}

export function registerProgress({ name = "", email = "", password = "" } = {}, success = false) {
  if (success) return { done: 3, total: 3, ratio: 1 };
  const done =
    (name.trim().length > 0 ? 1 : 0) +
    (EMAIL_PATTERN.test(email.trim()) ? 1 : 0) +
    (password.length >= 8 ? 1 : 0);
  return { done, total: 3, ratio: done / 3 };
}

// Point on the bridge arc for a 0..1 ratio, in SVG viewBox
// coordinates (arc path: M4 44 Q50 4 96 44). The ratio is an
// arc-length fraction — the same parameter Motion's pathLength
// uses — so the travelling node and the lit arc segment always
// end at exactly the same place.
const P0 = { x: 4, y: 44 };
const P1 = { x: 50, y: 4 };
const P2 = { x: 96, y: 44 };

function bezier(t) {
  return {
    x: (1 - t) ** 2 * P0.x + 2 * (1 - t) * t * P1.x + t ** 2 * P2.x,
    y: (1 - t) ** 2 * P0.y + 2 * (1 - t) * t * P1.y + t ** 2 * P2.y,
  };
}

function arcLength(t) {
  const steps = 64;
  let length = 0;
  let prev = bezier(0);
  for (let i = 1; i <= steps; i += 1) {
    const point = bezier((t * i) / steps);
    length += Math.hypot(point.x - prev.x, point.y - prev.y);
    prev = point;
  }
  return length;
}

const TOTAL_ARC = arcLength(1);

export function bridgePoint(ratio) {
  const clamped = Math.min(1, Math.max(0, ratio));
  if (clamped === 0) return { ...P0 };
  if (clamped === 1) return { ...P2 };
  const target = clamped * TOTAL_ARC;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 24; i += 1) {
    const mid = (low + high) / 2;
    if (arcLength(mid) < target) low = mid;
    else high = mid;
  }
  return bezier((low + high) / 2);
}
