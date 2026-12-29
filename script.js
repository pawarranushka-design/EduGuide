// Website logic. The data is in data.js.
const $ = (id) => document.getElementById(id);
const all = (sel) => document.querySelectorAll(sel);
const list = (rows) => rows.map((r) => `<li>${r}</li>`).join("");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const link = (url, text) => `<a class="btn" href="${url}" target="_blank" rel="noopener">${text}</a>`;

// ===== 0. Language and saved list =====
// Browser storage can be blocked, so every use is inside try/catch
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const store = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
let lang = load("eduguide_lang", "en");
const t = (s) => (lang === "en" || !words[s] ? s : words[s][lang === "hi" ? 0 : 1]);

// Swap every known English text on the page into the chosen language
function translate(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement.closest("script, .words, #lang, #typed, #ticker")) continue;
    node.en ??= node.textContent;
    const key = node.en.trim();
    if (key) node.textContent = node.en.replace(key, () => t(key));
  }
}

let saved = load("eduguide_saved", []);
if (!Array.isArray(saved)) saved = [];
const isSaved = (name) => saved.some((s) => s.name === name);
const saveButton = (m) => `<button type="button" class="save ${isSaved(m.name) ? "on" : ""}" data-name="${m.name}" data-link="${m.link}" data-last="${m.last || ""}">${isSaved(m.name) ? "★ Saved" : "☆ Save"}</button>`;

function showSaved() {
  $("savedCount").textContent = saved.length;
  $("savedList").innerHTML = saved.length
    ? saved.map((m) => `<article class="card"><h3>${m.name}</h3>${dateTag(m.last)}<p>${link(m.link, "Official website")} ${saveButton(m)}</p></article>`).join("")
    : `<p class="empty"><span>⭐</span>Nothing saved yet. Tap Save on any scholarship, exam or university.</p>`;
  translate($("savedList"));
}

document.addEventListener("click", (e) => {
  const b = e.target.closest(".save");
  if (!b) return;
  const { name, link: url, last } = b.dataset;
  saved = isSaved(name) ? saved.filter((s) => s.name !== name) : [...saved, { name, link: url, last }];
  store("eduguide_saved", saved);
  all(".save").forEach((x) => {
    if (x.dataset.name !== name) return;
    x.classList.toggle("on", isSaved(name));
    x.textContent = t(isSaved(name) ? "★ Saved" : "☆ Save");
    x.firstChild.en = isSaved(name) ? "★ Saved" : "☆ Save";
  });
  showSaved();
});

// ===== 1. Pages: show one section at a time =====
function showPage() {
  const id = ["eligibility", "abroad", "states", "career", "saved"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
  all(".view").forEach((v) => v.classList.toggle("on", v.id === id));
  all(".topbar nav a").forEach((a) => {
    a.classList.toggle("on", a.hash === "#" + id);
    // on phones the menu scrolls sideways: bring the current page into view
    if (a.hash === "#" + id) a.parentElement.scrollLeft = a.offsetLeft - a.parentElement.offsetLeft - 40;
  });
  scrollTo({ top: 0, behavior: "instant" });
}
addEventListener("hashchange", showPage);

// ===== 2. Animated text =====
// Each word of a heading jumps in one by one
function headings() {
  all(".words").forEach((h) => {
    h.dataset.en ??= h.textContent;
    h.innerHTML = t(h.dataset.en).split(" ")
      .map((w, i) => `<span style="animation-delay:${i * 0.15}s">${w}</span>`).join(" ");
  });
}

// Typing effect on the home page (whole characters, so Hindi letters do not break)
const typedWords = ["scholarship", "dream college", "entrance exam", "university abroad"];
const split = (s) => [...new Intl.Segmenter(lang).segment(s)].map((x) => x.segment);
let wordNo = 0, letters = 99, step = -1;
function type() {
  const word = split(t(typedWords[wordNo]));
  letters = Math.min(letters, word.length) + step;
  $("typed").textContent = word.slice(0, letters).join("");
  let wait = step > 0 ? 90 : 45;
  if (letters >= word.length) { step = -1; wait = 1400; }
  if (letters <= 0) { step = 1; wordNo = (wordNo + 1) % typedWords.length; wait = 250; }
  setTimeout(type, wait);
}
if (!calm) setTimeout(type, 1400);

function ticker() {
  const items = ["🎓 Scholarships", "🏛️ Top universities", "📝 Entrance exams", "🌍 Study abroad", "🤝 Trusts"];
  const tick = items.map((i) => i.slice(0, i.indexOf(" ") + 1) + t(i.slice(i.indexOf(" ") + 1))).join(" &nbsp;&nbsp; ") + " &nbsp;&nbsp; ";
  $("ticker").innerHTML = tick.repeat(8);
}

// ===== 3. Eligibility checker =====
$("level").add(new Option("Select", ""));
for (let n = 1; n <= 16; n++) {
  const option = new Option("", n);
  $("level").add(option);
}
function levelNames() {
  [...$("level").options].slice(1).forEach((o) => {
    const n = Number(o.value);
    o.textContent = n <= 12 ? `${t("Class")} ${n}` : `${t("Degree Year")} ${n - 12}`;
    o.firstChild.en = o.textContent;
  });
}
$("level").addEventListener("change", () => ($("courseBox").hidden = Number($("level").value) < 11));

// Returns null if not eligible, otherwise the list of answers still needed
function match(s, me) {
  if (!(me.level >= s.lv[0] && me.level <= s.lv[1]) && me.level !== s.also) return null;
  if (s.state && me.state !== s.state) return null;
  const need = [];
  if (s.girl) { if (!me.gender) need.push("gender"); else if (me.gender !== "F") return null; }
  if (s.cat) { if (!me.category) need.push("category"); else if (!s.cat.includes(me.category)) return null; }
  if (s.inc) { if (!me.income) need.push("family income"); else if (me.income > s.inc) return null; }
  if (s.pro) {
    if (!me.course) need.push("course type");
    else if (me.course === "other" || (me.course === "pro" && me.level < 13)) return null;
  }
  if (s.marks && me.level === 8) {
    const low = ["SC", "ST"].includes(me.category);
    if (me.marks < (low ? s.marksLow : s.marks)) return null;
  }
  return need;
}

const card = (s, need = [], n = 0) => `
  <article class="card" style="animation-delay:${n * 0.08}s">
    <h3>${s.name}</h3>
    ${s.last ? dateTag(s.last) : ""}
    ${s.src ? `<span class="tag ${s.src === "official" ? "" : "other"}">${s.src === "official" ? "Checked on official page" : "From other websites: confirm"}</span>` : ""}
    <p>${s.gives}</p>
    ${need.length ? `<p class="need"><span>Also depends on:</span> ${need.map((x) => `<b>${x}</b>`).join(" ")}</p>` : ""}
    ${s.notes ? `<details><summary>Rules and documents</summary><ul>${list(s.notes)}</ul><ul>${list(s.docs)}</ul></details>` : ""}
    <p>${link(s.link, "Official website")} ${saveButton(s)}</p>
  </article>`;

let answered = false;
function results() {
  const me = {
    level: Number($("level").value), marks: Number($("marks").value), state: $("state").value,
    gender: $("gender").value, income: Number($("income").value), category: $("category").value,
    course: Number($("level").value) >= 11 ? $("course").value : "",
  };
  const found = schemes.map((s) => ({ s, need: match(s, me) })).filter((x) => x.need);
  const sure = found.filter((x) => !x.need.length && !x.s.unsure);
  const maybe = found.filter((x) => x.need.length || x.s.unsure);
  const ways = routes.filter((r) => me.level >= r.lv[0] && me.level <= r.lv[1] && (!r.state || r.state === me.state));
  const exams = ways.filter((r) => r.type === "Exam");
  const admissions = ways.filter((r) => r.type === "Route");

  const ring = (number, total, label) => `<div><div class="ring" style="--p:${total ? (number / total) * 100 : 0}"><b>${number}</b></div><span>${label}</span></div>`;
  const group = (title, cards) => cards.length ? `<h2>${title}</h2><div class="cards">${cards.join("")}</div>` : "";

  $("result").innerHTML = `
    <div class="rings">${ring(sure.length, found.length, "Matching")}${ring(maybe.length, found.length, "To check")}${ring(ways.length, ways.length, "Exams and routes")}</div>
    ${group("✅ Main rules match", sure.map((x, n) => card(x.s, x.need, n)))}
    ${group("🔎 Check these rules", maybe.map((x, n) => card(x.s, x.need, n)))}
    ${found.length ? "" : `<p class="unlock">No scholarship in our list fits these answers. Also look at the State scholarships page.</p>`}
    ${group("📝 Entrance exams for you", exams.map((r, n) => card(r, [], n)))}
    ${group("🎓 Admission routes", admissions.map((r, n) => card(r, [], n)))}
    <p class="muted">This is a first check, not a final decision. Collected on 29 December 2026. College cut-off marks are not included.</p>`;
  translate($("result"));
}
$("form").addEventListener("submit", (event) => {
  event.preventDefault();
  answered = true;
  results();
});

// ===== 4. Study abroad =====
all(".subtabs button").forEach((b) => b.addEventListener("click", () => {
  all(".subtabs button").forEach((x) => x.classList.toggle("on", x === b));
  all(".panel").forEach((p) => (p.hidden = p.id !== "tab-" + b.dataset.tab));
}));

// Round buttons for choosing a country or a state
function chips(box, names, onPick) {
  $(box).innerHTML = names.map((n) => `<button type="button">${n}</button>`).join("");
  const buttons = [...$(box).children];
  const pick = (i) => {
    buttons.forEach((b, n) => b.classList.toggle("on", n === i));
    onPick(names[i]);
    translate();
  };
  buttons.forEach((b, i) => b.addEventListener("click", () => pick(i)));
  pick(0);
}

function dateTag(last) {
  if (!last) return `<span class="tag soon">Check date on website</span>`;
  const end = new Date(last + "T23:59:59");
  const nice = end.toLocaleDateString({ en: "en-GB", hi: "hi-IN", mr: "mr-IN" }[lang], { day: "numeric", month: "short", year: "numeric" });
  const days = Math.floor((end - new Date()) / 86400000);
  if (days < 0) return `<span class="tag closed">${t("Closed")} ${nice}</span>`;
  return `<span class="tag ${days <= 30 ? "soon" : ""}">${nice} · ${days} ${t("days left")}</span>`;
}

const flags = { USA: "🇺🇸", UK: "🇬🇧", Canada: "🇨🇦", Singapore: "🇸🇬", Australia: "🇦🇺", Switzerland: "🇨🇭", Germany: "🇩🇪" };

chips("countries", ["🌍 All", ...Object.entries(flags).map(([c, f]) => f + " " + c)], (label) => {
  const country = label.slice(label.indexOf(" ") + 1); // remove the flag
  $("uniList").innerHTML = unis
    .filter((u) => country === "All" || u.country === country)
    .map((u, n) => `
      <details class="row" style="animation-delay:${n * 0.06}s">
        <summary><span class="icon">${flags[u.country]}</span><div><h3>${u.name}</h3>${dateTag(u.last)}</div></summary>
        <div class="body">
          <div><b>✅ Criteria</b><ul>${list(u.need)}</ul></div>
          <div><b>💰 Money and scholarships</b><p>${u.money}</p></div>
          <div><b>🖊️ How to fill the form</b><ol>${list(u.steps)}</ol></div>
          ${u.country === "USA" ? `<div><b>📄 Documents</b><ul>${list(usDocs)}</ul></div>` : ""}
          <p>${link(u.link, "Official website")} ${saveButton(u)}</p>
        </div>
      </details>`).join("");
});

$("flips").innerHTML = abroadExams.map((e) => `
  <div class="flip" tabindex="0" aria-label="${e.name}. ${e.use}">
    <div>
      <div class="face front"><span>📝</span>${e.name}</div>
      <div class="face back"><p>${e.use}</p><a href="${e.link}" target="_blank" rel="noopener">Official website</a></div>
    </div>
  </div>`).join("");
all(".flip").forEach((card) => {
  card.addEventListener("click", () => card.classList.toggle("on"));
  card.addEventListener("keydown", (e) => { if (e.key === "Enter") card.classList.toggle("on"); });
});

const formSteps = ["Open the official website", "Register with your mobile or email", "Fill your details and upload documents", "Check everything, submit and save the receipt"];
const ticket = (m, icon, n) => `
  <article class="ticket" style="animation-delay:${n * 0.1}s">
    <div class="stub"><span>${icon}</span>${m.by}</div>
    <div>
      <h3>${m.name}</h3>
      <ul>${list(m.rules)}</ul>
      <details><summary>Documents and how to fill the form</summary><ul>${list(m.docs)}</ul><ol>${list(formSteps)}</ol></details>
      ${link(m.link, "Apply on official website")} ${saveButton(m)}
    </div>
  </article>`;
$("tickets").innerHTML = abroadMoney.map((m, n) => ticket(m, "🎟️", n)).join("");

// ===== 5. State scholarships =====
chips("stateChips", ["Maharashtra", "Uttar Pradesh", "Karnataka", "West Bengal", "Gujarat", "Rajasthan", "Bihar", "Madhya Pradesh", "Telangana", "Other state"], (state) => {
  $("stateList").innerHTML = stateMoney
    .filter((m) => m.state === state || m.state === "All")
    .map((m, n) => ticket(m, m.state === "All" ? "🤝" : "🏛️", n)).join("");
});

// ===== 6. Career guide =====
chips("careerChips", Object.keys(careers), (stage) => {
  $("careerList").innerHTML = careers[stage].map(([icon, title, what, leads], n) => `
    <article class="card" style="animation-delay:${n * 0.08}s"><span class="big">${icon}</span><h3>${title}</h3><p>${what}</p><p><b>${leads}</b></p></article>`).join("");
});

function applyLanguage() {
  document.documentElement.lang = lang;
  $("lang").value = lang;
  levelNames();
  headings();
  ticker();
  $("typed").textContent = t(typedWords[wordNo]);
  letters = 99;
  step = -1;
  if (answered) results();
  showSaved();
  // redraw open lists so dates use the new language
  ["countries", "stateChips", "careerChips"].forEach((id) => $(id).querySelector(".on").click());
  translate();
}
$("lang").addEventListener("change", () => { lang = $("lang").value; store("eduguide_lang", lang); applyLanguage(); });

applyLanguage();
showPage();