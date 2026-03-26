// ============================================================
//  TOPIC 6: Array.filter()
//  Keep only elements that pass a test, returns a NEW array
// ============================================================

function runFilter() {

  // ── Basic filter ─────────────────────────────────────────
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const evens    = numbers.filter(n => n % 2 === 0);
  const odds     = numbers.filter(n => n % 2 !== 0);
  const greaterThan5 = numbers.filter(n => n > 5);

  logger("── Basic filter ──", "title");
  logger(`original     = [${numbers}]`);
  logger(`evens        = [${evens}]`);
  logger(`odds         = [${odds}]`);
  logger(`> 5          = [${greaterThan5}]`);

  // ── filter strings ────────────────────────────────────────
  const fruits = ["apple", "apricot", "banana", "avocado", "blueberry", "cherry"];

  const startWithA = fruits.filter(f => f.startsWith("a"));
  const longNames  = fruits.filter(f => f.length > 6);

  logger("── filter strings ──", "title");
  logger(`fruits         = [${fruits}]`);
  logger(`starts with "a"= [${startWithA}]`);
  logger(`length > 6     = [${longNames}]`);

  // ── filter on objects ─────────────────────────────────────
  const products = [
    { name: "Laptop",  price: 1200, inStock: true  },
    { name: "Mouse",   price: 25,   inStock: true  },
    { name: "Monitor", price: 450,  inStock: false },
    { name: "Keyboard",price: 75,   inStock: true  },
    { name: "Webcam",  price: 90,   inStock: false },
  ];

  const inStock      = products.filter(p => p.inStock);
  const affordable   = products.filter(p => p.price < 100);
  const available    = products.filter(p => p.inStock && p.price < 100);

  logger("── filter on objects ──", "title");
  logger(`In stock       = [${inStock.map(p => p.name)}]`);
  logger(`price < 100    = [${affordable.map(p => p.name)}]`);
  logger(`inStock + cheap= [${available.map(p => p.name)}]`);

  // ── filter + map combined ─────────────────────────────────
  // Get names of in-stock items, uppercased
  const inStockNames = products
    .filter(p => p.inStock)
    .map(p => p.name.toUpperCase());

  logger("── filter + map combined ──", "title");
  logger(`In-stock (uppercase) = [${inStockNames}]`, "result");

  // ── remove duplicates via filter ──────────────────────────
  const withDups = [1, 2, 2, 3, 3, 3, 4, 5, 5];
  const unique   = withDups.filter((val, idx, arr) => arr.indexOf(val) === idx);

  logger("── Remove Duplicates ──", "title");
  logger(`with duplicates = [${withDups}]`);
  logger(`unique          = [${unique}]`, "result");
}
