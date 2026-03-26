# Lab 2 — Introduction to JavaScript

An interactive browser-based lab covering core JavaScript fundamentals with live code viewing and execution.

---

## Topics Covered

| # | Topic | Concepts |
|---|-------|----------|
| 1 | **var · let · const** | Scoping, hoisting, re-declaration, re-assignment rules |
| 2 | **Functions** | Declarations, expressions, defaults, rest params, recursion |
| 3 | **Arrow Functions** | `=>` syntax, concise body, implicit return, chaining |
| 4 | **Objects** | Literals, dot/bracket access, methods, shorthand, destructuring, nested |
| 5 | **map()** | Transform arrays, map on objects, chaining |
| 6 | **filter()** | Condition-based filtering, objects, combining with map |
| 7 | **Spread `...`** | Array/object spread, copy vs reference, rest destructuring |

---

## How to Run

Simply open `index.html` in any modern browser — no server, no build step, no dependencies.

```bash
# Option 1: Double-click index.html
# Option 2: Use VS Code Live Server (recommended)
# Option 3: Quick Python server
python -m http.server 3000
# then visit http://localhost:3000
```

---

## Project Structure

```
lab2/
├── index.html          # Main UI — sidebar + code viewer + output panel
└── js/
    ├── 01_var_let_const.js
    ├── 02_functions.js
    ├── 03_arrow_functions.js
    ├── 04_objects.js
    ├── 05_map.js
    ├── 06_filter.js
    ├── 07_spread.js
    └── app.js          # Topic registry, logger, syntax highlighter, nav
```

---

## How to Use the UI

1. Click a **topic** in the left sidebar
2. Read the **source code** in the middle panel (syntax-highlighted)
3. Press **▶ Run** to execute it — output appears in the right panel
4. Lines in **green** = key results, **blue** = section headers
