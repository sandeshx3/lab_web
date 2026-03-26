// ============================================================
//  TOPIC 5: Array.map()
//  Transform every element, returns a NEW array of same length
// ============================================================

function runMap() {

  // ── Basic map ─────────────────────────────────────────────
  const numbers = [1, 2, 3, 4, 5];

  const doubled  = numbers.map(n => n * 2);
  const squared  = numbers.map(n => n ** 2);
  const asString = numbers.map(n => `#${n}`);

  logger("── Basic map ──", "title");
  logger(`original = [${numbers}]`);
  logger(`doubled  = [${doubled}]`);
  logger(`squared  = [${squared}]`);
  logger(`string   = [${asString}]`);

  // ── map with index ────────────────────────────────────────
  // callback receives (element, index, array)
  const withIndex = numbers.map((n, i) => `${i}:${n}`);
  logger("── map with index ──", "title");
  logger(`(value:index) = [${withIndex}]`);

  // ── map on array of objects ───────────────────────────────
  const students = [
    { name: "Alice", grade: 85 },
    { name: "Bob",   grade: 92 },
    { name: "Carol", grade: 78 },
    { name: "Dan",   grade: 95 },
  ];

  // Extract a single field
  const names = students.map(s => s.name);
  logger("── map on objects ──", "title");
  logger(`names = [${names}]`);

  // Transform each object (add a new field)
  const withLetterGrade = students.map(s => ({
    ...s,
    letter: s.grade >= 90 ? "A" : s.grade >= 80 ? "B" : "C",
  }));
  withLetterGrade.forEach(s =>
    logger(`${s.name}: ${s.grade} → ${s.letter}`)
  );

  // ── Chaining map ─────────────────────────────────────────
  const prices  = [10, 25, 8, 50, 15];
  const withTax = prices
    .map(p => p * 1.13)          // add 13% tax
    .map(p => `$${p.toFixed(2)}`); // format as currency

  logger("── Chaining map ──", "title");
  logger(`prices  = [${prices}]`);
  logger(`withTax = [${withTax}]`, "result");

  // ── map vs forEach ────────────────────────────────────────
  logger("── map vs forEach ──", "title");
  logger(`map    → returns a NEW array (use when you need the result)`);
  logger(`forEach→ returns undefined  (use for side-effects only)`);
}
