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

// Point on the bridge arc (quadratic bezier) for a 0..1 ratio,
// returned as percentages of the scene box.
export function bridgePoint(ratio) {
  const t = Math.min(1, Math.max(0, ratio));
  const p0 = { x: 4, y: 78 };
  const p1 = { x: 50, y: 6 };
  const p2 = { x: 96, y: 78 };
  const x = (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * p1.x + t ** 2 * p2.x;
  const y = (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * p1.y + t ** 2 * p2.y;
  return { x, y };
}
