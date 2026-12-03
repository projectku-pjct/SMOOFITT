/* ================= SMOOFIT – Healthy Lifestyle App (demo) =================
   Semua data disimpan di localStorage perangkat. Ganti data produk/target di bagian CONFIG. */

// ---------- CONFIG ----------
const TARGET = { kcal: 2000, protein: 90, carb: 210, fat: 65, water: 8, steps: 8000 };
const FAST_END = { h: 12, m: 30 };           // puasa intermiten 16:8 berakhir pukul 12.30
const SHIPPING = 10000;
const ALLERGIES = ["Kacang", "Susu", "Telur", "Makanan laut", "Gandum", "Kedelai"];
const CONDITIONS = ["Diabetes", "Maag", "Asam lambung (GERD)", "Hipertensi", "Kolesterol tinggi", "Asam urat"];
const NO_ALLERGY = "Tidak ada alergi";
const NO_CONDITION = "Tidak ada riwayat penyakit";

// Menu sama dengan video promosi. Foto: kiwi-banana.png, berry-glow.png, banana-oat.png + kiwi.png, stroberi.png, pisang.png
const PRODUCTS = [
  { id: 1, name: "Kiwi Banana", ing: "Kiwi, pisang, yogurt", cat: "Smoothie", price: 32000, kcal: 180, protein: 6, carb: 34, fat: 3, img: "kiwi-banana.png", fruitImg: "kiwi.png", bg: "#dcebc6", allergens: ["Susu"], pop: 5 },
  { id: 2, name: "Berry Glow", ing: "Stroberi, berry, yogurt", cat: "Smoothie", price: 34000, kcal: 160, protein: 5, carb: 30, fat: 3, img: "berry-glow.png", fruitImg: "stroberi.png", bg: "#f6d6de", allergens: ["Susu"], pop: 4 },
  { id: 3, name: "Banana Oat", ing: "Pisang, oat, susu", cat: "Smoothie", price: 35000, kcal: 210, protein: 8, carb: 38, fat: 4, img: "banana-oat.png", fruitImg: "pisang.png", bg: "#f4e6c9", allergens: ["Susu"], pop: 3 },
  // Jus buah segar – foto dari buah-segar.jpg: jeruk.png, jeruk-merah.png, kiwi-iris.png
  { id: 4, name: "Orange Sunrise", ing: "Jeruk, lemon, madu", cat: "Jus", price: 25000, kcal: 120, protein: 1, carb: 28, fat: 0, fruits: ["jeruk.png"], bg: "#fde3c2", allergens: [], pop: 2 },
  { id: 5, name: "Blood Orange Fresh", ing: "Jeruk merah, stroberi, mint", cat: "Jus", price: 27000, kcal: 115, protein: 1, carb: 26, fat: 0, fruits: ["jeruk-merah.png", "stroberi.png"], bg: "#f9d6cf", allergens: [], pop: 2 },
  { id: 6, name: "Kiwi Fresh", ing: "Kiwi, apel hijau, lemon", cat: "Jus", price: 26000, kcal: 110, protein: 1, carb: 25, fat: 0, fruits: ["kiwi-iris.png", "kiwi.png"], bg: "#e0efcc", allergens: [], pop: 1 },
];
// Gambar produk: gelas (img) untuk smoothie, susunan buah (fruits) untuk jus
const visual = (p, big = false) => p.img
  ? `<img class="p-glass" src="${p.img}" alt="${p.name}" loading="lazy" /><img class="p-fruit-img" src="${p.fruitImg}" alt="" loading="lazy" />`
  : `<div class="fruit-stack ${big ? "big" : ""}">${p.fruits.map((f, i) => `<img class="fs-${i}" src="${f}" alt="${i ? "" : p.name}" loading="lazy" />`).join("")}</div>`;
const thumbSrc = (p) => p.img || p.fruits[0];
// Contoh hasil pindai (simulasi – bukan analisis gambar sungguhan)
const SCAN_SAMPLES = [
  { name: "Nasi merah + ayam panggang", emoji: "🍱", kcal: 520, protein: 34, carb: 62, fat: 12 },
  { name: "Salad sayur dengan telur", emoji: "🥗", kcal: 280, protein: 16, carb: 18, fat: 15 },
  { name: "Oatmeal pisang", emoji: "🥣", kcal: 310, protein: 9, carb: 54, fat: 6 },
  { name: "Gado-gado", emoji: "🥙", kcal: 430, protein: 18, carb: 40, fat: 22 },
];

// ---------- ICONS ----------
const ICON = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 20h16M7 16V9M12 16V5M17 16v-4"/></svg>',
  scan: '<svg viewBox="0 0 24 24"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M12 9v6M9 12h6"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  cart: '<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 7H6"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-4 5 5 0 0 1 9 4c-2 4.6-9 9-9 9z"/></svg>',
  drop: '<svg viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
  steps: '<svg viewBox="0 0 24 24"><path d="M8 15c-2 0-3-2-3-4.5S6 5 8 5s2.5 2.5 2.5 5S10 15 8 15zM16 19c-2 0-2.5-2.5-2.5-5s1-5.5 3-5.5 3 3 3 5.5-1.5 5-3.5 5z"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>',
  gift: '<svg viewBox="0 0 24 24"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7S10 3 7.5 4 9 7 12 7zm0 0s2-4 4.5-3S15 7 12 7z"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/></svg>',
  logout: '<svg viewBox="0 0 24 24"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7M8 11h5"/></svg>',
  timer: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/></svg>',
  fire: '<svg viewBox="0 0 24 24"><path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7z"/></svg>',
};

// ---------- STATE ----------
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem("smoofit_" + k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("smoofit_" + k, JSON.stringify(v)); } catch {} },
};
const todayKey = () => new Date().toISOString().slice(0, 10);
let user = store.get("user", null);
let day = store.get("day", null);
if (!day || day.date !== todayKey()) day = { date: todayKey(), water: 0, steps: 0, activity: 0, logs: [] };
let cart = store.get("cart", []);
let favs = store.get("favs", []);
const saveAll = () => { store.set("user", user); store.set("day", day); store.set("cart", cart); store.set("favs", favs); };

// ---------- HELPERS ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rp = (n) => "Rp " + n.toLocaleString("id-ID");
const num = (n) => Math.round(n).toLocaleString("id-ID");
const pct = (a, b) => Math.max(0, Math.min(100, Math.round((a / b) * 100)));
const initial = () => (user?.name || "S").trim().charAt(0).toUpperCase();
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function bmi(w, h) { if (!w || !h) return null; const v = w / ((h / 100) ** 2); return isFinite(v) && v > 5 && v < 90 ? v : null; }
function bmiCat(v) { if (v == null) return "Belum dihitung"; if (v < 18.5) return "Berat badan kurang"; if (v < 25) return "Normal"; if (v < 30) return "Berat badan berlebih"; return "Obesitas"; }
function totals() {
  return day.logs.reduce((a, l) => ({ kcal: a.kcal + l.kcal, protein: a.protein + l.protein, carb: a.carb + l.carb, fat: a.fat + l.fat }), { kcal: 0, protein: 0, carb: 0, fat: 0 });
}
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2400); }
function showScreen(id) { $$(".screen").forEach((s) => (s.hidden = s.id !== id)); window.scrollTo(0, 0); }
function open(id) { $("#" + id).hidden = false; document.body.style.overflow = "hidden"; }
function close(id) { $("#" + id).hidden = true; document.body.style.overflow = ""; }
document.addEventListener("click", (e) => {
  const c = e.target.closest("[data-close]"); if (c) close(c.dataset.close);
  if (e.target.classList.contains("overlay")) close(e.target.id);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") $$(".overlay").forEach((o) => !o.hidden && close(o.id)); });

// ================= AUTH =================
let registering = false;
$("#togglePass").innerHTML = ICON.eye;
$("#togglePass").addEventListener("click", () => { const p = $("#loginPass"); p.type = p.type === "password" ? "text" : "password"; });
$("#switchAuth").addEventListener("click", () => {
  registering = !registering;
  $("#nameField").hidden = !registering;
  $("#authTitle").textContent = registering ? "Create Your Account" : "Let’s Connect With Us!";
  $("#authSubmit").textContent = registering ? "SIGN UP" : "LOGIN";
  $("#switchText").textContent = registering ? "Already have an account?" : "Don’t have an account?";
  $("#switchAuth").textContent = registering ? "Login" : "Sign up";
  $("#loginError").textContent = "";
});
$("#forgotBtn").addEventListener("click", () => toast("Link reset password akan dikirim ke emailmu (demo)"));
$("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("#loginEmail").value.trim(), pass = $("#loginPass").value;
  if (!/^\S+@\S+\.\S+$/.test(email)) return ($("#loginError").textContent = "Please enter a valid email address.");
  if (pass.length < 6) return ($("#loginError").textContent = "Password must be at least 6 characters.");
  // Demo: kata sandi TIDAK disimpan. Hubungkan ke backend autentikasi untuk produksi.
  enter(email, registering ? $("#regName").value.trim() : "");
});
$$(".social").forEach((b) => b.addEventListener("click", () => enter(`pengguna.${b.dataset.social.toLowerCase()}@smoofit.id`, "")));
function enter(email, name) {
  const existing = store.get("user", null);
  if (existing && existing.email === email && existing.done) { user = existing; startApp(); return; }
  user = { email, name: name || existing?.name || "", weight: null, height: null, allergies: [], conditions: [], done: false };
  saveAll(); startOnboarding();
}

// ================= ONBOARDING =================
let step = 1;
function optList(el, items, none, key) {
  const all = [...items, none];
  const custom = user[key].filter((x) => !all.includes(x));
  el.innerHTML = all.map((o) => `<button type="button" class="opt ${user[key].includes(o) ? "on" : ""}" data-v="${esc(o)}"><span>${esc(o)}</span><span class="mark">${user[key].includes(o) ? "✓" : "+"}</span></button>`).join("") +
    custom.map((o) => `<button type="button" class="opt on" data-v="${esc(o)}"><span>${esc(o)}</span><span class="mark">✕</span></button>`).join("") +
    `<div class="opt-other"><input class="input" placeholder="Lainnya…" data-other /><button type="button" class="btn btn-outline btn-sm" data-add>Tambah</button></div>`;
  $$(".opt", el).forEach((b) => b.addEventListener("click", () => {
    const v = b.dataset.v; let arr = user[key];
    if (v === none) arr = arr.includes(none) ? [] : [none];
    else { arr = arr.filter((x) => x !== none); arr = arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]; }
    user[key] = arr; optList(el, items, none, key);
  }));
  const add = () => { const inp = $("[data-other]", el); const v = inp.value.trim(); if (!v) return; user[key] = [...user[key].filter((x) => x !== none && x !== v), v]; optList(el, items, none, key); };
  $("[data-add]", el).addEventListener("click", add);
  $("[data-other]", el).addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); add(); } });
}
function updateBmi() {
  const v = bmi(parseFloat($("#obWeight").value), parseFloat($("#obHeight").value));
  $("#bmiValue").textContent = v ? v.toFixed(1).replace(".", ",") : "—";
  $("#bmiCat").textContent = bmiCat(v);
  const dot = $("#bmiDot");
  if (v) { dot.style.opacity = 1; dot.style.left = Math.max(2, Math.min(98, ((v - 15) / 20) * 100)) + "%"; } else dot.style.opacity = 0;
}
["#obWeight", "#obHeight"].forEach((s) => $(s).addEventListener("input", updateBmi));
function renderStep() {
  $$(".ob-panel").forEach((p) => (p.hidden = Number(p.dataset.step) !== step));
  $$(".ob-progress i").forEach((i, k) => i.classList.toggle("on", k < step));
  $("#obStepText").textContent = `Langkah ${step} dari 3`;
  $("#obBack").hidden = step === 1;
  $("#obNext").textContent = step === 3 ? "Simpan & lanjutkan" : "Lanjutkan →";
  $("#obError").textContent = "";
  if (step === 2) optList($("#allergyList"), ALLERGIES, NO_ALLERGY, "allergies");
  if (step === 3) optList($("#conditionList"), CONDITIONS, NO_CONDITION, "conditions");
}
function startOnboarding() {
  step = 1;
  $("#obName").value = user.name || ""; $("#obWeight").value = user.weight || ""; $("#obHeight").value = user.height || "";
  updateBmi(); renderStep(); showScreen("screen-onboarding");
}
$("#obBack").addEventListener("click", () => { step--; renderStep(); });
$("#obNext").addEventListener("click", () => {
  if (step === 1) {
    const name = $("#obName").value.trim(), w = parseFloat($("#obWeight").value), h = parseFloat($("#obHeight").value);
    if (!name) return ($("#obError").textContent = "Nama tidak boleh kosong.");
    if (!(w >= 20 && w <= 300)) return ($("#obError").textContent = "Isi berat badan antara 20–300 kg.");
    if (!(h >= 100 && h <= 250)) return ($("#obError").textContent = "Isi tinggi badan antara 100–250 cm.");
    Object.assign(user, { name, weight: w, height: h });
  }
  if (step === 2 && !user.allergies.length) return ($("#obError").textContent = "Pilih minimal satu opsi.");
  if (step === 3) {
    if (!user.conditions.length) return ($("#obError").textContent = "Pilih minimal satu opsi.");
    user.done = true; saveAll(); startApp(); toast(`Selamat datang, ${user.name}! 🌿`); return;
  }
  saveAll(); step++; renderStep();
});

// ================= APP SHELL =================
const PAGES = [
  { id: "home", label: "Beranda", icon: "home" },
  { id: "tracker", label: "Pelacak", icon: "chart" },
  { id: "scan", label: "Pindai", icon: "scan" },
  { id: "shop", label: "Toko", icon: "bag" },
  { id: "recipes", label: "Resep", icon: "book", desktopOnly: true },
  { id: "profile", label: "Profil", icon: "user" },
];
let current = "home";
function buildNav() {
  $("#bottomNav").innerHTML = PAGES.filter((p) => !p.desktopOnly).map((p) => p.id === "scan"
    ? `<button class="tab tab-fab" data-go="scan"><span class="fab">${ICON.scan}</span><span>${p.label}</span></button>`
    : `<button class="tab" data-go="${p.id}">${ICON[p.icon]}<span>${p.label}</span></button>`).join("");
  $("#sideNav").innerHTML = PAGES.map((p) => `<button class="side-link" data-go="${p.id}">${ICON[p.icon]}${p.label}</button>`).join("");
  $$('[data-icon]').forEach((e) => (e.innerHTML = ICON[e.dataset.icon]));
}
document.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"); if (g) go(g.dataset.go); });
function go(id) {
  if (id === "scan") { openScan(); return; }
  current = id;
  $$(".page").forEach((p) => (p.hidden = p.id !== "page-" + id));
  $$("[data-go]").forEach((b) => b.classList.toggle("active", b.dataset.go === id));
  $("#appbarTitle").textContent = PAGES.find((p) => p.id === id).label;
  render(); window.scrollTo({ top: 0, behavior: "smooth" });
}
function render() {
  $("#sideAvatar").textContent = initial(); $("#sideName").textContent = user.name;
  const count = cart.reduce((a, i) => a + i.qty, 0);
  $("#cartBadge").hidden = !count; $("#cartBadge").textContent = count;
  ({ home: renderHome, tracker: renderTracker, shop: renderShop, recipes: renderRecipes, profile: renderProfile })[current]();
}
function startApp() { buildNav(); showScreen("screen-app"); go("home"); }

// ================= BERANDA =================
function score() {
  const t = totals();
  const parts = [t.kcal / TARGET.kcal, t.protein / TARGET.protein, day.water / TARGET.water, day.steps / TARGET.steps].map((x) => Math.min(1, x));
  return Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100);
}
function insightText(s) {
  if (s >= 75) return ["Energi kamu terlihat bagus!", "Asupan dan aktivitasmu hari ini sudah seimbang. Pertahankan!"];
  if (s >= 40) return ["Kamu di jalur yang benar", "Tambahkan air minum dan protein untuk mencapai targetmu."];
  return ["Ayo mulai harimu!", "Catat makanan pertamamu lewat tombol Pindai, atau pesan smoothie sehat."];
}
function fastInfo() {
  const now = new Date(), end = new Date(); end.setHours(FAST_END.h, FAST_END.m, 0, 0);
  const start = new Date(end.getTime() - 16 * 3600e3);
  if (now >= end) { end.setDate(end.getDate() + 1); start.setDate(start.getDate() + 1); }
  const fasting = now >= start && now < end;
  const target = fasting ? end : start;
  const d = Math.max(0, target - now), h = Math.floor(d / 3600e3), m = Math.floor((d % 3600e3) / 6e4), s = Math.floor((d % 6e4) / 1e3);
  return { fasting, clock: [h, m, s].map((x) => String(x).padStart(2, "0")).join(":") };
}
function macroBars(t) {
  return [["Protein", t.protein, TARGET.protein, "var(--amber)"], ["Karbo", t.carb, TARGET.carb, "var(--green)"], ["Lemak", t.fat, TARGET.fat, "var(--coral)"]]
    .map(([n, v, tg, c]) => `<div class="macro"><div class="row"><span>${n}</span><span><b>${Math.round(v)}</b>/${tg}g</span></div><div class="bar"><i style="width:${pct(v, tg)}%;background:${c}"></i></div></div>`).join("");
}
function renderHome() {
  const t = totals(), s = score(), [title, sub] = insightText(s), f = fastInfo();
  const date = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
  const left = Math.max(0, TARGET.kcal - t.kcal + day.activity);
  $("#page-home").innerHTML = `
    <div class="hello"><div><p class="eyebrow">${date}</p><h1>Halo, ${esc(user.name)} 👋</h1></div><div class="avatar">${initial()}</div></div>
    <div class="home-grid">
      <div>
        <div class="insight">
          <div><span class="pill">${ICON.spark} Wawasan hari ini</span><h2>${title}</h2><p>${sub}</p></div>
          <div class="ring" style="--p:${s}"><div><b>${s}</b><small>skor</small></div></div>
        </div>
        <div class="card fast" id="fastCard">
          <div class="ic">${ICON.clock}</div>
          <div><p class="eyebrow">Puasa intermiten · 16:8</p><b id="fastClock">${f.clock}</b><small>${f.fasting ? "Waktu puasa tersisa · berakhir pukul 12.30" : "Jendela makan · puasa mulai pukul 20.30"}</small></div>
          <span class="chev">${ICON.chev}</span>
        </div>
      </div>
      <div>
        <div class="sec-head"><div><p class="eyebrow">Ringkasan hari ini</p><h2>Nutrisi harian</h2></div><button class="link" data-go="tracker">Detail</button></div>
        <div class="card nutri">
          <div class="nutri-top">
            <div class="ring" style="--p:${pct(t.kcal, TARGET.kcal)}"><div><b>${num(t.kcal)}</b><small>dari ${num(TARGET.kcal)} kkal</small></div></div>
            <div><p class="muted">Sisa kalori</p><p class="big-num">${num(left)}<small>kkal</small></p><p class="ok">${t.kcal <= TARGET.kcal ? "Tepat di jalur target" : "Melebihi target harian"}</p></div>
          </div>
          <div class="macros">${macroBars(t)}</div>
        </div>
      </div>
    </div>
    <div class="grid-2" style="margin-top:16px">
      <div class="card mini water-card"><div class="ic" style="background:#d9eff0;color:#3a9aa0">${ICON.drop}</div><span class="lbl2">Air minum</span><span class="val">${day.water}<small> /${TARGET.water} gelas</small></span><button class="plus" id="addWater" aria-label="Tambah air">+</button></div>
      <div class="card mini"><div class="ic" style="background:var(--mint);color:var(--green)">${ICON.steps}</div><span class="lbl2">Langkah</span><span class="val">${num(day.steps)}<small> /${num(TARGET.steps)}</small></span><span class="ok" style="text-align:right">${pct(day.steps, TARGET.steps)}%</span></div>
    </div>
    <div class="sec-head"><div><p class="eyebrow">${mealNow()} sehat</p><h2>Rekomendasi makanan</h2></div><button class="link" data-go="recipes">Semua resep</button></div>
    <div class="recipe-row">${recipePicks().map(recipeCard).join("")}</div>
    <div class="sec-head"><h2>Smoothie & jus untukmu</h2><button class="link" data-go="shop">Lihat toko</button></div>
    <div class="products">${safeProducts().slice(0, 3).map(productCard).join("")}</div>`;
  $("#addWater").addEventListener("click", addWater);
  $("#fastCard").addEventListener("click", () => toast("Jadwal puasa 16:8 · makan 12.30–20.30"));
  bindProducts($("#page-home"));
  bindRecipes($("#page-home"));
}
setInterval(() => { const el = $("#fastClock"); if (el) el.textContent = fastInfo().clock; }, 1000);
function addWater() { if (day.water >= 12) return toast("Hebat, kamu sudah minum banyak hari ini!"); day.water++; saveAll(); render(); toast("💧 +1 gelas air dicatat"); }

// ================= PELACAK =================
function renderTracker() {
  const t = totals(), left = Math.max(0, TARGET.kcal - t.kcal + day.activity);
  $("#page-tracker").innerHTML = `
    <div class="tracker-grid">
      <div>
        <div class="kcal-hero">
          <p class="eyebrow">Kalori dikonsumsi</p>
          <div class="ring" style="--p:${pct(t.kcal, TARGET.kcal)}"><div><b>${num(t.kcal)}</b><small>kkal</small></div></div>
          <div class="kcal-split"><div><small>Target</small><b>${num(TARGET.kcal)}</b></div><div><small>Aktivitas</small><b>+${num(day.activity)}</b></div><div><small>Tersisa</small><b>${num(left)}</b></div></div>
        </div>
        <div class="grid-2" style="margin-top:16px">
          <div class="card">
            <p class="eyebrow" style="color:#3a9aa0">Air</p>
            <p class="big-num" style="font-size:1.6rem">${day.water}<small class="muted"> / ${TARGET.water} gelas</small></p>
            <div class="cups">${Array.from({ length: TARGET.water }, (_, i) => `<button class="${i < day.water ? "on" : ""}" data-cup="${i}" aria-label="Gelas ${i + 1}"></button>`).join("")}</div>
            <button class="soft-btn" id="tWater">${ICON.plus} Tambah</button>
          </div>
          <div class="card">
            <p class="eyebrow">Langkah</p>
            <p class="big-num" style="font-size:1.6rem">${num(day.steps)}<small class="muted"> / ${num(TARGET.steps)}</small></p>
            <div class="bar" style="margin:14px 0 18px"><i style="width:${pct(day.steps, TARGET.steps)}%;background:var(--green)"></i></div>
            <button class="soft-btn" id="tSteps">${ICON.plus} 500 langkah</button>
          </div>
        </div>
      </div>
      <div>
        <div class="sec-head"><h2>Makronutrisi</h2><span class="muted" style="font-size:.85rem">Target harian</span></div>
        <div class="card macro-list">
          ${[["Protein", t.protein, TARGET.protein, "var(--amber)"], ["Karbo", t.carb, TARGET.carb, "var(--green)"], ["Lemak", t.fat, TARGET.fat, "var(--coral)"]].map(([n, v, tg, c]) => `
            <div class="macro-line"><span><i class="dot" style="background:${c}"></i>${n}</span><div class="bar"><i style="width:${pct(v, tg)}%;background:${c}"></i></div><span class="num">${Math.round(v)} <small>/ ${tg}g</small></span></div>`).join("")}
        </div>
        <div class="sec-head"><h2>Catatan makan</h2><button class="link" data-go="scan">+ Pindai</button></div>
        <div class="card log-list">
          ${day.logs.length ? day.logs.slice().reverse().map((l, i) => `
            <div class="log"><div class="emo">${l.img ? `<img src="${l.img}" alt="" />` : l.emoji}</div><div class="info"><b>${esc(l.name)}</b><br><small>${l.time} · P ${l.protein}g · K ${l.carb}g · L ${l.fat}g</small></div><span class="k">${l.kcal} kkal</span><button class="icon-btn" style="width:32px;height:32px;font-size:.8rem" data-del="${day.logs.length - 1 - i}" aria-label="Hapus">✕</button></div>`).join("")
            : `<p class="empty">Belum ada catatan. Pindai makananmu atau pesan dari Toko.</p>`}
        </div>
      </div>
    </div>`;
  $$("[data-cup]").forEach((b) => b.addEventListener("click", () => { const n = +b.dataset.cup + 1; day.water = day.water === n ? n - 1 : n; saveAll(); render(); }));
  $("#tWater").addEventListener("click", addWater);
  $("#tSteps").addEventListener("click", () => { day.steps += 500; day.activity = Math.round(day.steps * 0.04); saveAll(); render(); toast("👟 +500 langkah"); });
  $$("[data-del]").forEach((b) => b.addEventListener("click", () => { day.logs.splice(+b.dataset.del, 1); saveAll(); render(); }));
}
function logFood(item) {
  day.logs.push({ name: item.name, emoji: item.emoji || "🍽️", img: item.img || item.fruits?.[0] || null, kcal: item.kcal, protein: item.protein, carb: item.carb, fat: item.fat, time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) });
  saveAll();
}

// ================= PINDAI (simulasi) =================
function openScan() {
  $("#scanModal").innerHTML = `
    <button class="icon-btn close" data-close="scanOverlay" aria-label="Tutup">✕</button>
    <p class="eyebrow">Pindai makanan</p><h2 style="margin:4px 0 14px">Foto makananmu</h2>
    <div class="scan-box" id="scanBox"><div class="scan-frame"></div><div><div style="font-size:2.4rem">📷</div><p>Pilih foto untuk mulai</p></div></div>
    <input type="file" accept="image/*" capture="environment" id="scanFile" hidden />
    <div class="m-row"><button class="btn btn-outline grow" id="pickPhoto">Pilih foto</button><button class="btn btn-dark grow" id="runScan">Analisis</button></div>
    <div id="scanResult"></div>
    <p class="note">Mode demo: hasil berupa contoh estimasi, bukan analisis gambar sungguhan. Hubungkan ke layanan pengenal makanan untuk versi produksi.</p>`;
  open("scanOverlay");
  $("#pickPhoto").addEventListener("click", () => $("#scanFile").click());
  $("#scanFile").addEventListener("change", (e) => {
    const f = e.target.files[0]; if (!f) return;
    const url = URL.createObjectURL(f);
    $("#scanBox").innerHTML = `<img src="${url}" alt="Foto makanan" /><div class="scan-frame"></div>`;
  });
  $("#runScan").addEventListener("click", () => {
    const box = $("#scanBox"); box.insertAdjacentHTML("beforeend", '<div class="scan-line"></div>');
    $("#runScan").disabled = true; $("#runScan").textContent = "Menganalisis…";
    setTimeout(() => {
      $(".scan-line", box)?.remove(); $("#runScan").disabled = false; $("#runScan").textContent = "Pindai ulang";
      const r = SCAN_SAMPLES[Math.floor(Math.random() * SCAN_SAMPLES.length)];
      $("#scanResult").innerHTML = `<div class="result"><h3><span style="font-size:1.6rem">${r.emoji}</span>${r.name}</h3>
        <div class="m-stats"><div>${r.kcal}<small>kkal</small></div><div>${r.protein}g<small>Protein</small></div><div>${r.carb}g<small>Karbo</small></div><div>${r.fat}g<small>Lemak</small></div></div>
        <button class="btn btn-dark btn-block" id="saveScan">Tambahkan ke catatan</button></div>`;
      $("#saveScan").addEventListener("click", () => { logFood(r); close("scanOverlay"); render(); toast(`✅ ${r.name} dicatat (${r.kcal} kkal)`); });
    }, 1800);
  });
}

// ================= TOKO =================
let shopCat = "Semua", shopSort = "pop";
const conflicts = (p) => p.allergens.filter((a) => user.allergies.includes(a));
const safeProducts = () => [...PRODUCTS].sort((a, b) => conflicts(a).length - conflicts(b).length || b.pop - a.pop);
function productCard(p) {
  const c = conflicts(p);
  return `<article class="product" data-pid="${p.id}">
    <div class="p-visual" style="background:${p.bg}">
      ${c.length ? `<span class="warn">⚠ ${c.join(", ")}</span>` : ""}
      ${visual(p)}
      <button class="fav ${favs.includes(p.id) ? "on" : ""}" data-fav="${p.id}" aria-label="Favorit">${ICON.heart}</button>
    </div>
    <div class="p-body"><h3>${p.name}</h3><small>${p.ing}</small>
      <div class="p-foot"><span class="price">${rp(p.price)}</span><button class="add" data-add="${p.id}" aria-label="Tambah ke keranjang">+</button></div>
    </div></article>`;
}
function bindProducts(root) {
  $$(".product", root).forEach((el) => el.addEventListener("click", (e) => {
    const id = +el.dataset.pid;
    if (e.target.closest("[data-fav]")) { favs = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id]; saveAll(); render(); return; }
    if (e.target.closest("[data-add]")) { addToCart(id, "Regular", 1); return; }
    openProduct(id);
  }));
}
function renderShop() {
  let list = PRODUCTS.filter((p) => shopCat === "Semua" || (shopCat === "Favorit" ? favs.includes(p.id) : p.cat === shopCat));
  list = list.sort((a, b) => shopSort === "low" ? a.price - b.price : shopSort === "high" ? b.price - a.price : shopSort === "kcal" ? a.kcal - b.kcal : b.pop - a.pop);
  $("#page-shop").innerHTML = `
    <div class="shop-hero">
      <p class="eyebrow">Segar setiap hari</p><h2>Sehatnya bikin nagih.</h2><p>Buah asli, tanpa gula tambahan.</p>
      <button class="btn btn-light btn-sm" id="heroMenu">Lihat menu ${ICON.chev}</button>
    </div>
    <div class="chips">${["Semua", "Smoothie", "Jus", "Favorit"].map((c) => `<button class="chip ${c === shopCat ? "on" : ""}" data-cat="${c}">${c === "Favorit" ? "♥ " : ""}${c}</button>`).join("")}</div>
    <div class="sec-head" id="menuTop"><h2>Pilihan favorit</h2>
      <select class="sort" id="sortSel" aria-label="Urutkan">
        <option value="pop">Urutkan: Populer</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option><option value="kcal">Kalori terendah</option>
      </select></div>
    ${list.length ? `<div class="products">${list.map(productCard).join("")}</div>` : `<p class="empty">Belum ada produk favorit. Ketuk ♥ pada produk.</p>`}`;
  $("#sortSel").value = shopSort;
  $("#sortSel").addEventListener("change", (e) => { shopSort = e.target.value; renderShop(); });
  $$("[data-cat]").forEach((b) => b.addEventListener("click", () => { shopCat = b.dataset.cat; renderShop(); }));
  $("#heroMenu").addEventListener("click", () => $("#menuTop").scrollIntoView({ behavior: "smooth", block: "start" }));
  bindProducts($("#page-shop"));
}
let pm = {};
function openProduct(id) {
  const p = PRODUCTS.find((x) => x.id === id); pm = { id, size: "Regular", qty: 1 };
  const draw = () => {
    const c = conflicts(p), price = (p.price + (pm.size === "Large" ? 6000 : 0)) * pm.qty;
    $("#productModal").innerHTML = `
      <button class="icon-btn close" data-close="productOverlay" aria-label="Tutup">✕</button>
      <div class="m-visual" style="background:${p.bg}">${visual(p, true)}</div>
      <p class="eyebrow">${p.cat}</p><h2 style="font-size:1.6rem">${p.name}</h2><p class="muted">${p.ing}</p>
      ${c.length ? `<div class="alert">⚠ Mengandung <b>${c.join(", ")}</b> yang ada di daftar alergimu.</div>` : ""}
      <div class="m-stats"><div>${p.kcal}<small>kkal</small></div><div>${p.protein}g<small>Protein</small></div><div>${p.carb}g<small>Karbo</small></div><div>${p.fat}g<small>Lemak</small></div></div>
      <p class="lbl" style="margin-top:0">Ukuran</p>
      <div class="chips" style="margin:0">${["Regular", "Large"].map((s) => `<button class="chip ${pm.size === s ? "on" : ""}" data-size="${s}">${s}${s === "Large" ? " (+Rp 6.000)" : ""}</button>`).join("")}</div>
      <div class="m-row"><div class="qty"><button id="pmMinus">−</button><b>${pm.qty}</b><button id="pmPlus">+</button></div>
        <button class="btn btn-dark grow" id="pmAdd">Tambah · ${rp(price)}</button></div>`;
    $$("[data-size]", $("#productModal")).forEach((b) => b.addEventListener("click", () => { pm.size = b.dataset.size; draw(); }));
    $("#pmMinus").addEventListener("click", () => { pm.qty = Math.max(1, pm.qty - 1); draw(); });
    $("#pmPlus").addEventListener("click", () => { pm.qty++; draw(); });
    $("#pmAdd").addEventListener("click", () => { addToCart(id, pm.size, pm.qty); close("productOverlay"); });
  };
  draw(); open("productOverlay");
}

// ================= RESEP =================
let recipeMeal = "Semua", recipeSafe = false;
const rConflicts = (r) => r.allergens.filter((a) => user.allergies.includes(a));
function recipePicks() {
  const now = mealNow();
  return [...RECIPES].sort((a, b) => rConflicts(a).length - rConflicts(b).length || (b.meal === now) - (a.meal === now)).slice(0, 3);
}
function recipeCard(r) {
  const c = rConflicts(r);
  return `<article class="recipe" data-rid="${r.id}">
    <div class="r-photo"><img src="${r.img}" alt="${r.name}" loading="lazy" />
      <span class="r-tag">${r.meal}</span>${c.length ? `<span class="warn">⚠ ${c.join(", ")}</span>` : ""}</div>
    <div class="r-body"><h3>${r.name}</h3>
      <div class="r-meta"><span>${ICON.timer} ${r.time} mnt</span><span>${ICON.fire} ${r.kcal} kkal</span><span>${r.protein}g protein</span></div>
    </div></article>`;
}
function bindRecipes(root) { $$(".recipe", root).forEach((el) => el.addEventListener("click", () => openRecipe(el.dataset.rid))); }
function renderRecipes() {
  let list = RECIPES.filter((r) => recipeMeal === "Semua" || r.meal === recipeMeal);
  if (recipeSafe) list = list.filter((r) => !rConflicts(r).length);
  $("#page-recipes").innerHTML = `
    <div class="recipe-hero"><div><p class="eyebrow">Bukan cuma smoothie</p><h2>Resep sehat untuk setiap waktu makan</h2>
      <p>Pilih resep, ikuti langkahnya, lalu catat kalorinya ke Pelacak dengan sekali ketuk.</p></div></div>
    <div class="chips">${MEALS.map((m) => `<button class="chip ${m === recipeMeal ? "on" : ""}" data-meal="${m}">${m}</button>`).join("")}
      <button class="chip ${recipeSafe ? "on" : ""}" id="safeToggle">✓ Aman untuk alergiku</button></div>
    ${list.length ? `<div class="recipe-grid">${list.map(recipeCard).join("")}</div>` : `<p class="empty">Tidak ada resep yang cocok dengan filter ini.</p>`}
    <p class="note">Nilai gizi adalah perkiraan per porsi. Foto: Unsplash.</p>`;
  $$("[data-meal]").forEach((b) => b.addEventListener("click", () => { recipeMeal = b.dataset.meal; renderRecipes(); }));
  $("#safeToggle").addEventListener("click", () => { recipeSafe = !recipeSafe; renderRecipes(); });
  bindRecipes($("#page-recipes"));
}
function openRecipe(id) {
  const r = RECIPES.find((x) => x.id === id), c = rConflicts(r);
  $("#recipeModal").innerHTML = `
    <button class="icon-btn close" data-close="recipeOverlay" aria-label="Tutup">✕</button>
    <div class="rm-photo"><img src="${r.img}" alt="${r.name}" /></div>
    <p class="eyebrow">${r.meal}</p><h2 style="font-size:1.6rem;margin:2px 0 6px">${r.name}</h2><p class="muted">${r.desc}</p>
    <div class="r-meta big"><span>${ICON.timer} ${r.time} menit</span><span>🍽 ${r.serve} porsi</span></div>
    ${c.length ? `<div class="alert">⚠ Mengandung <b>${c.join(", ")}</b> yang ada di daftar alergimu. Ganti bahan tersebut atau pilih resep lain.</div>` : ""}
    <div class="m-stats"><div>${r.kcal}<small>kkal/porsi</small></div><div>${r.protein}g<small>Protein</small></div><div>${r.carb}g<small>Karbo</small></div><div>${r.fat}g<small>Lemak</small></div></div>
    <div class="rm-cols">
      <div><h3 class="rm-h">Bahan</h3><ul class="ing">${r.ing.map((i) => `<li>${i}</li>`).join("")}</ul></div>
      <div><h3 class="rm-h">Cara membuat</h3><ol class="steps">${r.steps.map((s) => `<li>${s}</li>`).join("")}</ol></div>
    </div>
    <button class="btn btn-dark btn-block" id="logRecipe" style="margin-top:18px">Catat 1 porsi ke Pelacak (${r.kcal} kkal)</button>`;
  open("recipeOverlay");
  $("#logRecipe").addEventListener("click", () => { logFood({ ...r, emoji: "🍽️" }); close("recipeOverlay"); render(); toast(`✅ ${r.name} dicatat (${r.kcal} kkal)`); });
}

// ================= KERANJANG =================
const unit = (i) => PRODUCTS.find((p) => p.id === i.id).price + (i.size === "Large" ? 6000 : 0);
function addToCart(id, size, qty) {
  const f = cart.find((i) => i.id === id && i.size === size);
  f ? (f.qty += qty) : cart.push({ id, size, qty });
  saveAll(); render(); toast(`🛒 ${PRODUCTS.find((p) => p.id === id).name} masuk keranjang`);
}
function renderCart() {
  const sub = cart.reduce((a, i) => a + unit(i) * i.qty, 0);
  $("#cartBody").innerHTML = cart.length ? cart.map((i, k) => { const p = PRODUCTS.find((x) => x.id === i.id); return `
    <div class="cart-item"><div class="thumb" style="background:${p.bg}"><img src="${thumbSrc(p)}" alt="" /></div>
      <div class="info"><b>${p.name}</b><small>${i.size} · ${p.kcal} kkal</small><span class="price">${rp(unit(i) * i.qty)}</span></div>
      <div class="qty"><button data-q="${k}" data-d="-1">−</button><b>${i.qty}</b><button data-q="${k}" data-d="1">+</button></div></div>`; }).join("")
    : `<p class="empty">Keranjangmu masih kosong 🥤</p><button class="btn btn-dark" data-close="cartOverlay" data-go="shop">Belanja sekarang</button>`;
  $("#cartFoot").hidden = !cart.length;
  $("#cartFoot").innerHTML = `<div class="row"><span class="muted">Subtotal</span><b>${rp(sub)}</b></div>
    <div class="row"><span class="muted">Ongkir</span><b>${rp(SHIPPING)}</b></div>
    <div class="row total"><span>Total</span><span>${rp(sub + SHIPPING)}</span></div>
    <label class="muted" style="font-size:.85rem;display:flex;gap:8px;align-items:center"><input type="checkbox" id="logOrder" checked /> Catat kalori pesanan ke Pelacak</label>
    <button class="btn btn-dark btn-block" id="checkout">Pesan Sekarang</button>`;
  $$("[data-q]").forEach((b) => b.addEventListener("click", () => { const i = cart[+b.dataset.q]; i.qty += +b.dataset.d; if (i.qty <= 0) cart.splice(+b.dataset.q, 1); saveAll(); renderCart(); render(); }));
  $("#checkout")?.addEventListener("click", () => {
    if ($("#logOrder").checked) cart.forEach((i) => { const p = PRODUCTS.find((x) => x.id === i.id); for (let n = 0; n < i.qty; n++) logFood(p); });
    cart = []; saveAll(); close("cartOverlay"); render(); toast("✅ Pesanan diterima! Smoothie-mu sedang disiapkan");
  });
}
$("#cartBtn").addEventListener("click", () => { renderCart(); open("cartOverlay"); });

// ================= PROFIL =================
function renderProfile() {
  const v = bmi(user.weight, user.height);
  $("#page-profile").innerHTML = `
    <div class="profile-grid">
      <div>
        <div class="profile-card" id="editProfile"><div class="avatar">${initial()}</div>
          <div><b style="font-size:1.15rem">${esc(user.name)}</b><small>${esc(user.email)}</small><span class="member">SMOOFIT MEMBER</span></div><span class="chev">${ICON.chev}</span></div>
        <div class="card body-stats" style="margin-top:14px">
          <div><small>Berat badan</small><b>${user.weight}<small>kg</small></b></div>
          <div><small>IMT</small><b>${v ? v.toFixed(1).replace(".", ",") : "—"}</b><span class="cat">${bmiCat(v)}</span></div>
          <div><small>Tinggi badan</small><b>${user.height}<small>cm</small></b></div>
        </div>
        <div class="card" style="margin-top:14px">
          <b>Alergi makanan</b><div class="tags">${user.allergies.map((a) => `<span class="tag">${esc(a)}</span>`).join("")}</div>
          <b>Riwayat penyakit</b><div class="tags">${user.conditions.map((a) => `<span class="tag">${esc(a)}</span>`).join("")}</div>
          <p class="muted" style="font-size:.88rem">Data kesehatan dari isianmu, bukan diagnosis medis. Tersimpan hanya di perangkat ini.</p>
        </div>
      </div>
      <div>
        <p class="eyebrow" style="margin:6px 4px 10px">Kesehatan saya</p>
        <div class="card menu-list">
          ${[["heart", "#e6f0df", "var(--green)", "Profil kesehatan", "Ubah nama, BB, TB, IMT & riwayat kesehatan", "edit"],
             ["book", "#f8efd3", "#b4821f", "Rencana makan saya", "Resep sehat sesuai alergimu", "plan"],
             ["gift", "#fbe3dc", "var(--coral)", "Tantangan & voucher", "3 hadiah tersedia", "voucher"],
             ["shield", "#e5f3f4", "#3a9aa0", "Privasi & data", "Hapus data di perangkat ini", "reset"],
             ["logout", "#f1f0e9", "var(--muted)", "Keluar", "Kembali ke halaman masuk", "logout"]].map(([ic, bg, col, t, s, a]) => `
            <button class="menu-item" data-act="${a}"><span class="ic" style="background:${bg};color:${col}">${ICON[ic]}</span><span><b>${t}</b><small>${s}</small></span><span class="chev">${ICON.chev}</span></button>`).join("")}
        </div>
      </div>
    </div>`;
  $("#editProfile").addEventListener("click", startOnboarding);
  $$("[data-act]").forEach((b) => b.addEventListener("click", () => {
    const a = b.dataset.act;
    if (a === "edit") startOnboarding();
    if (a === "plan") go("recipes");
    if (a === "voucher") toast("🎁 Voucher: SEHAT10 – diskon 10% (demo)");
    if (a === "logout") { registering && $("#switchAuth").click(); showScreen("screen-auth"); toast("Kamu sudah keluar"); }
    if (a === "reset" && confirm("Hapus semua data SMOOFIT di perangkat ini?")) { localStorage.clear(); location.reload(); }
  }));
}

// ================= START (splash → login / app) =================
function showSplash(next) {
  showScreen("screen-splash");
  const sp = $("#screen-splash"); sp.classList.remove("leave"); void sp.offsetWidth; sp.classList.add("play");
  setTimeout(() => sp.classList.add("leave"), 1700);
  setTimeout(next, 2100);
}
$("#authBack").addEventListener("click", () => {
  if (registering) { $("#switchAuth").click(); return; }   // dari Sign up kembali ke Login
  showSplash(() => showScreen("screen-auth"));
});
showSplash(() => (user?.done ? startApp() : showScreen("screen-auth")));
