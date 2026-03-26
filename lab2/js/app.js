// ============================================================
//  app.js — Sidebar registration, code display, runner
// ============================================================

// ── Topics registry ──────────────────────────────────────────
const TOPICS = [
  {
    id: "var-let-const",
    label: "1. var · let · const",
    file: "js/01_var_let_const.js",
    fn: runVarLetConst,
  },
  {
    id: "functions",
    label: "2. Functions",
    file: "js/02_functions.js",
    fn: runFunctions,
  },
  {
    id: "arrow-functions",
    label: "3. Arrow Functions",
    file: "js/03_arrow_functions.js",
    fn: runArrowFunctions,
  },
  {
    id: "objects",
    label: "4. Objects",
    file: "js/04_objects.js",
    fn: runObjects,
  },
  {
    id: "map",
    label: "5. map()",
    file: "js/05_map.js",
    fn: runMap,
  },
  {
    id: "filter",
    label: "6. filter()",
    file: "js/06_filter.js",
    fn: runFilter,
  },
  {
    id: "spread",
    label: "7. Spread  ...",
    file: "js/07_spread.js",
    fn: runSpread,
  },
];

let currentTopic = null;

// ── Logger used by all topic files ───────────────────────────
function logger(msg, type = "log") {
  const out  = document.getElementById("output");
  const line = document.createElement("p");
  line.className = `log-line ${type === "title" ? "title"
                             : type === "result" ? "result"
                             : type === "warn"   ? "warn"
                             : type === "error"  ? "error"
                             : ""}`;
  line.textContent = msg;
  out.appendChild(line);
}

// ── Code display ─────────────────────────────────────────────
async function loadCode(filePath, label) {
  document.getElementById("file-label").textContent = label;
  const pre = document.getElementById("code-view");
  try {
    const res  = await fetch(filePath);
    const text = await res.text();
    pre.innerHTML = highlight(text);
  } catch {
    pre.textContent = `// Could not load ${filePath}`;
  }
}

// ── Minimal syntax highlighter ───────────────────────────────
function highlight(code) {
  const escape = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  return escape(code)
    // comments
    .replace(/(\/\/[^\n]*)/g, '<span class="cmt">$1</span>')
    // strings
    .replace(/(`[^`]*`|"[^"]*"|'[^']*')/g, '<span class="str">$1</span>')
    // numbers
    .replace(/\b(\d+\.?\d*)\b/g, '<span class="num">$1</span>')
    // keywords
    .replace(/\b(const|let|var|function|return|if|else|for|while|new|delete|typeof|in|of|true|false|null|undefined|class|this|import|export|default|async|await)\b/g,
             '<span class="kw">$1</span>')
    // function names
    .replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?=\()/g, '<span class="fn">$1</span>');
}

// ── Sidebar build ─────────────────────────────────────────────
function buildNav() {
  const nav = document.getElementById("nav");

  const label = document.createElement("div");
  label.className = "section-label";
  label.textContent = "Topics";
  nav.appendChild(label);

  TOPICS.forEach(topic => {
    const btn = document.createElement("button");
    btn.textContent = topic.label;
    btn.dataset.id  = topic.id;
    btn.addEventListener("click", () => selectTopic(topic));
    nav.appendChild(btn);
  });
}

// ── Select topic ─────────────────────────────────────────────
function selectTopic(topic) {
  currentTopic = topic;

  // Update active button
  document.querySelectorAll("nav button").forEach(b => {
    b.classList.toggle("active", b.dataset.id === topic.id);
  });

  // Clear output
  document.getElementById("output").innerHTML = "";

  // Load code
  loadCode(topic.file, topic.label);
}

// ── Run current topic ─────────────────────────────────────────
function runCurrent() {
  if (!currentTopic) {
    alert("Please select a topic first.");
    return;
  }
  document.getElementById("output").innerHTML = "";
  try {
    currentTopic.fn();
  } catch (err) {
    logger(`Error: ${err.message}`, "error");
  }
}

// ── Init ─────────────────────────────────────────────────────
buildNav();
// Auto-select first topic
selectTopic(TOPICS[0]);
