// ============================================================
//  TOPIC 1: var, let, const
//  Understanding variable declarations and their scoping rules
// ============================================================

function runVarLetConst() {

  // ── var ──────────────────────────────────────────────────
  // Function-scoped, can be re-declared, hoisted to top of function.
  var name = "Alice";
  var name = "Bob"; // re-declaration is allowed with var
  logger("── var ──", "title");
  logger(`name = "${name}" (re-declared, last value wins)`);

  // var is function-scoped, not block-scoped
  if (true) {
    var city = "Kathmandu";
  }
  logger(`city accessed outside if-block = "${city}" (var leaks out of blocks)`);

  // ── let ──────────────────────────────────────────────────
  // Block-scoped, cannot be re-declared in the same scope.
  let age = 20;
  age = 21; // re-assignment is allowed
  logger("── let ──", "title");
  logger(`age = ${age} (re-assigned from 20 → 21)`);

  if (true) {
    let blockVar = "I only exist in this block";
    logger(`Inside block: "${blockVar}"`);
  }
  // blockVar is not accessible here — block-scoped
  logger(`Outside block: blockVar is not accessible (ReferenceError if accessed)`);

  // ── const ────────────────────────────────────────────────
  // Block-scoped, must be initialised, cannot be re-assigned.
  const PI = 3.14159;
  logger("── const ──", "title");
  logger(`PI = ${PI} (cannot be changed)`);

  // const with objects — the binding is constant, not the contents
  const person = { name: "Charlie", age: 25 };
  person.age = 26; // modifying the object is fine
  logger(`person.age after mutation = ${person.age} (object contents can change)`);
  logger(`But person = {} would throw TypeError (can't re-assign const)`);

  // ── Comparison table ─────────────────────────────────────
  logger("── Summary ──", "title");
  logger("var   → function-scoped, hoisted, re-declarable");
  logger("let   → block-scoped, not hoisted, no re-declaration");
  logger("const → block-scoped, not hoisted, no re-assignment");
  logger("✅ Rule of thumb: prefer const, use let when you need to re-assign, avoid var", "result");
}
