// ============================================================
//  TOPIC 7: Spread Operator  ...
//  Expand arrays / objects — also rest params & destructuring
// ============================================================

function runSpread() {

  // ── Spread with Arrays ────────────────────────────────────
  const arr1 = [1, 2, 3];
  const arr2 = [4, 5, 6];

  const combined   = [...arr1, ...arr2];
  const withExtra  = [0, ...arr1, ...arr2, 7];
  const copy       = [...arr1]; // shallow copy

  logger("── Spread with Arrays ──", "title");
  logger(`arr1          = [${arr1}]`);
  logger(`arr2          = [${arr2}]`);
  logger(`combined      = [${combined}]`);
  logger(`withExtra     = [${withExtra}]`);
  logger(`copy (no ref) = [${copy}]`);

  // ── Copy ≠ Reference ─────────────────────────────────────
  copy.push(99);
  logger("── Spread creates a new array (no reference sharing) ──", "title");
  logger(`After copy.push(99):`);
  logger(`arr1 = [${arr1}]  ← unchanged`);
  logger(`copy = [${copy}]  ← modified independently`);

  // ── Spread to pass array as function args ─────────────────
  const nums = [3, 1, 4, 1, 5, 9, 2, 6];
  logger("── Spread as Function Arguments ──", "title");
  logger(`nums = [${nums}]`);
  logger(`Math.max(...nums) = ${Math.max(...nums)}`);
  logger(`Math.min(...nums) = ${Math.min(...nums)}`, "result");

  // ── Spread with Objects ───────────────────────────────────
  const defaults = { theme: "dark", lang: "en", fontSize: 14 };
  const userPrefs = { lang: "np", fontSize: 16 };

  // later keys override earlier ones
  const merged = { ...defaults, ...userPrefs };

  logger("── Spread with Objects ──", "title");
  logger(`defaults  = ${JSON.stringify(defaults)}`);
  logger(`userPrefs = ${JSON.stringify(userPrefs)}`);
  logger(`merged    = ${JSON.stringify(merged)}`);

  // ── Object copy & extend ──────────────────────────────────
  const original = { id: 1, name: "Alice", role: "user" };
  const promoted = { ...original, role: "admin", updatedAt: "2025-01-01" };

  logger("── Object Copy & Extend ──", "title");
  logger(`original = ${JSON.stringify(original)}`);
  logger(`promoted = ${JSON.stringify(promoted)}`, "result");

  // ── Spread vs Rest ────────────────────────────────────────
  // Spread: expands an iterable outward
  // Rest:   collects remaining items inward

  const [first, second, ...remaining] = [10, 20, 30, 40, 50];
  logger("── Spread vs Rest (destructuring) ──", "title");
  logger(`array = [10, 20, 30, 40, 50]`);
  logger(`first     = ${first}`);
  logger(`second    = ${second}`);
  logger(`remaining = [${remaining}]`);

  const { name: pName, ...rest } = { name: "Bob", age: 25, city: "Pokhara" };
  logger("── Rest in object destructuring ──", "title");
  logger(`name = ${pName}`);
  logger(`rest = ${JSON.stringify(rest)}`, "result");
}
