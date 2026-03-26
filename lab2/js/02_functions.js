// ============================================================
//  TOPIC 2: Functions
//  Declaration, expression, parameters, defaults, return values
// ============================================================

function runFunctions() {

  // ── Function Declaration ──────────────────────────────────
  // Hoisted — can be called before it appears in the file.
  function greet(name) {
    return `Hello, ${name}!`;
  }
  logger("── Function Declaration ──", "title");
  logger(greet("Alice"));
  logger(greet("Bob"));

  // ── Function Expression ───────────────────────────────────
  // Assigned to a variable — NOT hoisted.
  const square = function (n) {
    return n * n;
  };
  logger("── Function Expression ──", "title");
  logger(`square(5) = ${square(5)}`);
  logger(`square(9) = ${square(9)}`);

  // ── Default Parameters ────────────────────────────────────
  function greetUser(name = "Guest", greeting = "Welcome") {
    return `${greeting}, ${name}!`;
  }
  logger("── Default Parameters ──", "title");
  logger(greetUser());                      // uses both defaults
  logger(greetUser("Charlie"));             // name provided, greeting default
  logger(greetUser("Dana", "Good morning")); // both provided

  // ── Rest Parameters ───────────────────────────────────────
  // Collect unlimited arguments into an array.
  function sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
  }
  logger("── Rest Parameters (...args) ──", "title");
  logger(`sum(1, 2, 3)        = ${sum(1, 2, 3)}`);
  logger(`sum(10, 20, 30, 40) = ${sum(10, 20, 30, 40)}`);

  // ── Multiple Return Values (via object) ───────────────────
  function getMinMax(numbers) {
    return {
      min: Math.min(...numbers),
      max: Math.max(...numbers),
    };
  }
  const { min, max } = getMinMax([3, 1, 7, 2, 9, 4]);
  logger("── Returning Multiple Values ──", "title");
  logger(`Array: [3, 1, 7, 2, 9, 4]`);
  logger(`min = ${min}, max = ${max}`, "result");

  // ── Recursive Function ────────────────────────────────────
  function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  }
  logger("── Recursion ──", "title");
  logger(`factorial(5) = ${factorial(5)}`);
  logger(`factorial(6) = ${factorial(6)}`, "result");
}
