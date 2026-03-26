// ============================================================
//  TOPIC 3: Arrow Functions  =>
//  Shorter syntax, lexical `this`, concise body
// ============================================================

function runArrowFunctions() {

  // ── Basic syntax ──────────────────────────────────────────
  // Traditional function
  const double_old = function (n) { return n * 2; };

  // Arrow function — full body
  const double = (n) => { return n * 2; };

  // Arrow function — concise body (implicit return, no braces)
  const triple = n => n * 3;

  // Arrow with multiple params
  const add = (a, b) => a + b;

  // Arrow with no params
  const sayHello = () => "Hello, World!";

  logger("── Basic Arrow Syntax ──", "title");
  logger(`double(4)        = ${double(4)}`);
  logger(`triple(4)        = ${triple(4)}`);
  logger(`add(3, 7)        = ${add(3, 7)}`);
  logger(`sayHello()       = ${sayHello()}`);

  // ── Concise vs Block body ─────────────────────────────────
  // Concise (implicit return)
  const multiply = (a, b) => a * b;

  // Block body (explicit return required)
  const multiplyVerbose = (a, b) => {
    const result = a * b;
    return result;
  };
  logger("── Concise vs Block Body ──", "title");
  logger(`multiply(6, 7)        = ${multiply(6, 7)}`);
  logger(`multiplyVerbose(6, 7) = ${multiplyVerbose(6, 7)}`);

  // ── Returning an object literal (wrap in parentheses!) ────
  const makeUser = (name, age) => ({ name, age });
  const user = makeUser("Alice", 30);
  logger("── Returning Object Literal ──", "title");
  logger(`makeUser("Alice", 30) = ${JSON.stringify(user)}`);

  // ── Arrow functions in array methods ─────────────────────
  const numbers = [1, 2, 3, 4, 5];

  const doubled = numbers.map(n => n * 2);
  const evens   = numbers.filter(n => n % 2 === 0);
  const total   = numbers.reduce((acc, n) => acc + n, 0);

  logger("── Arrows in Array Methods ──", "title");
  logger(`numbers            = [${numbers}]`);
  logger(`map(n => n*2)      = [${doubled}]`);
  logger(`filter(n => n%2=0) = [${evens}]`);
  logger(`reduce(sum)        = ${total}`, "result");

  // ── Chaining arrows ───────────────────────────────────────
  const result = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    .filter(n => n % 2 === 0)  // keep evens
    .map(n => n * n)            // square them
    .reduce((acc, n) => acc + n, 0); // sum

  logger("── Chained Arrow Operations ──", "title");
  logger(`[1..10] → filter evens → square → sum = ${result}`, "result");
}
