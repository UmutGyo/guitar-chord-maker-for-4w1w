/* Üst çubuk, tema, görünüm, akort, hata bildirimi, defter — Repertuar sitesiyle ortak arayüz davranışları */
(() => {
"use strict";
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
window.openDlg = (h) => openDlg(h);
window.showToast = msg => showToast(msg);
const ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const lset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const fire = n => window.dispatchEvent(new Event(n));
let toastT;
function showToast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200); }

/* ---------- 20 TEMA (Repertuar ile aynı) ---------- */
const THEMES = {
  "Dark":             ["#141418", "#1E1E24", "#F4F4F8", "#00ACC1", "#FFFFFF", "#3F3F4A", "#0B0B0E", "#2C2C36"],
  "Light":            ["#F8FAFC", "#FFFFFF", "#0F172A", "#2563EB", "#FFFFFF", "#CBD5E1", "#FFFFFF", "#DBEAFE"],
  "Slate Light":      ["#E2E8F0", "#F8FAFC", "#0F172A", "#0EA5E9", "#FFFFFF", "#94A3B8", "#FFFFFF", "#E0F2FE"],
  "Modern Dark":      ["#121212", "#222225", "#FFFFFF", "#00ACC1", "#FFFFFF", "#52525B", "#18181B", "#2E2E33"],
  "Tokyo Night":      ["#1A1B26", "#24283B", "#C0CAF5", "#7AA2F7", "#15161E", "#565F89", "#16161E", "#2F3549"],
  "Catppuccin Mocha": ["#1E1E2E", "#28283D", "#CDD6F4", "#CBA6F7", "#11111B", "#585B70", "#11111B", "#313244"],
  "Emerald Studio":   ["#0F1714", "#182620", "#ECFDF5", "#10B981", "#062217", "#3B6B57", "#09100D", "#1F352B"],
  "Sunset Amber":     ["#1A1412", "#281E1A", "#FEF3C7", "#F59E0B", "#1A1412", "#6B4F43", "#120D0B", "#382923"],
  "Synthwave":        ["#191326", "#241B38", "#F8F7FF", "#F43F5E", "#FFFFFF", "#634B96", "#120D1D", "#32254D"],
  "Rose Pine":        ["#191724", "#26233A", "#E0DEF4", "#EBBCBA", "#191724", "#6E6A86", "#1F1D2E", "#393552"],
  "Classic Light":    ["#F5F5F5", "#FFFFFF", "#333333", "#0078D7", "#FFFFFF", "#A3A3A3", "#FFFFFF", "#E3E3E3"],
  "Nord":             ["#2E3440", "#3B4252", "#ECEFF4", "#88C0D0", "#1E222A", "#616E88", "#242933", "#434C5E"],
  "Midnight Purple":  ["#13111C", "#1D192B", "#EDE9FE", "#A855F7", "#FFFFFF", "#5B4B82", "#0E0C15", "#2D2442"],
  "Crimson Studio":   ["#141416", "#1F1F23", "#F4F4F5", "#E11D48", "#FFFFFF", "#52525B", "#0D0D0F", "#2D1B22"],
  "Gruvbox Dark":     ["#282828", "#32302F", "#EBDBB2", "#FE8019", "#1D2021", "#665C54", "#1D2021", "#3C3836"],
  "Cyberpunk":        ["#0D0E15", "#171926", "#E2E8F0", "#FACC15", "#0D0E15", "#475078", "#08090D", "#23273D"],
  "Dracula":          ["#282a36", "#383a4d", "#f8f8f2", "#ff79c6", "#282a36", "#6272a4", "#21222c", "#44475a"],
  "Forest":           ["#1B261B", "#2C3E2C", "#E8F5E9", "#FBC02D", "#1B261B", "#4CAF50", "#141D14", "#384D38"],
  "Coffee":           ["#3E2723", "#4E342E", "#D7CCC8", "#FFAB91", "#3E2723", "#A1887F", "#2B1B18", "#5D4037"],
  "Ocean":            ["#0D1B2A", "#1B263B", "#FFFFFF", "#415A77", "#FFFFFF", "#5C7A9E", "#0A1420", "#25324B"]
};
window.T = {};
function setTheme(n) {
  const t = THEMES[n] || THEMES.Dark;
  ["bg", "sec", "fg", "ac", "acf", "bd", "inp", "sel"].forEach((x, i) => { document.documentElement.style.setProperty("--" + x, t[i]); T[x] = t[i]; });
  localStorage.theme = n;
  document.documentElement.style.colorScheme = parseInt(t[0].slice(1, 3), 16) > 128 ? "light" : "dark";
  document.querySelectorAll("#themeMenu button").forEach(b => b.classList.toggle("on", b.dataset.th === n));
  fire("themechange");
}
$("themeMenu").innerHTML = Object.entries(THEMES).map(([n, c]) =>
  `<button data-th="${n}" style="justify-content:flex-start;gap:8px"><i style="width:34px;height:14px;border-radius:4px;border:1px solid ${c[5]};background:linear-gradient(90deg,${c[0]} 33%,${c[1]} 33% 66%,${c[3]} 66%)"></i>${n}</button>`).join("");
$("themeMenu").onclick = e => { const b = e.target.closest("button[data-th]"); if (b) { setTheme(b.dataset.th); showToast("Tema: " + b.dataset.th); } };
setTheme(THEMES[localStorage.theme] ? localStorage.theme : "Dark");

/* ---------- açılır menüler ---------- */
const closeAll = () => document.querySelectorAll(".dropdown-panel").forEach(p => p.classList.remove("open"));
let openDrop = null;
function placeMenu(btn, menu) {                      // arayüz boyutu (zoom) yüzünden koordinatlar z'ye bölünür
  const z = window.UIZ || 1, r = btn.getBoundingClientRect();
  menu.style.top = Math.min(innerHeight / z - 120, r.bottom / z + 6) + "px";
  menu.style.right = Math.max(8, Math.min(innerWidth / z - 265, (innerWidth - r.right) / z)) + "px";
}
function toggleDrop(btn, menu) {
  const was = menu.classList.contains("open"); closeAll(); openDrop = null;
  if (was) return;
  placeMenu(btn, menu); menu.classList.add("open"); openDrop = [btn, menu];
}
[["bTheme", "themeMenu"], ["bViewMenu", "viewMenu"], ["bScale", "scaleMenu"]].forEach(([b, m]) => $(b).addEventListener("click", e => { e.stopPropagation(); toggleDrop($(b), $(m)); }));
document.addEventListener("click", e => { if (!e.target.closest(".dropdown-panel")) closeAll(); });

/* ---------- ortak dialog ---------- */
const dlg = $("dlg");
function openDlg(html, floating) {
  dlg.innerHTML = html; dlg.classList.toggle("nb-floating", !!floating);
  dlg.style.height = floating ? "min(640px,90dvh)" : ""; dlg.showModal();
}
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => { dlg.classList.remove("nb-floating"); dlg.style.height = ""; });
const dh = t => `<div class="dh"><span>${t}</span><button onclick="this.closest('dialog').close()">✕</button></div>`;

/* ---------- arayüz boyutu (her cihaz görünümü için ayrı) ---------- */
const SC_DEF = { phone: .8, tablet: .9, pc: 1 }, SC_NAME = { phone: "📱 Telefon", tablet: "📟 Tablet", pc: "🖥️ PC" };
let scPrefs = ls("akor.uiScale", {});
const scGet = (m = resolveView()) => scPrefs[m] ?? SC_DEF[m];
function applyScale() {
  const z = scGet(); window.UIZ = z;
  document.documentElement.style.setProperty("--uiz", z); document.documentElement.style.zoom = z;
  $("scVal").textContent = Math.round(z * 100) + "%"; $("scRange").value = Math.round(z * 100); $("scMode").textContent = SC_NAME[resolveView()];
  if (openDrop) placeMenu(...openDrop);
  fire("viewchange");
}
function scSet(v) { scPrefs[resolveView()] = Math.max(.5, Math.min(1.6, Math.round(v * 100) / 100)); lset("akor.uiScale", scPrefs); applyScale(); }
$("scDec").onclick = () => scSet(scGet() - .05); $("scInc").onclick = () => scSet(scGet() + .05);
$("scRange").oninput = e => scSet(+e.target.value / 100);
$("scVal").onclick = () => { delete scPrefs[resolveView()]; lset("akor.uiScale", scPrefs); applyScale(); };

/* ---------- odak modu: klavye dışındaki her şeyi gizler ---------- */
let focusFS = false;                                  // tam ekranı Odak mı açtı?
function setFocus(on) {
  document.body.classList.toggle("focus-mode", on); $("bFocus").classList.toggle("on", on); closeAll();
  const de = document.documentElement;
  if (on) {
    if (!document.fullscreenElement && de.requestFullscreen) { focusFS = true; de.requestFullscreen().catch(() => { focusFS = false; }); }
    showToast("Odak modu: çıkmak için ✕ ya da Esc");
  } else {
    if (focusFS && document.fullscreenElement) document.exitFullscreen().catch(() => {});
    focusFS = false;
  }
  fire("viewchange");
}
$("bFocus").onclick = () => setFocus(true); $("bFocusOff").onclick = () => setFocus(false);
document.addEventListener("keydown", e => {
  if (document.querySelector("dialog[open]")) return;
  const foc = document.body.classList.contains("focus-mode");
  if (e.key === "Escape" && foc) setFocus(false);
});

/* ---------- cihaz görünümü ---------- */
let viewPref = localStorage.viewPref || "auto";
const resolveView = () => viewPref !== "auto" ? viewPref : innerWidth <= 720 ? "phone" : innerWidth <= 1080 ? "tablet" : "pc";
function applyView(mode = viewPref) {
  viewPref = mode; localStorage.viewPref = mode;
  document.body.classList.remove("view-phone", "view-tablet", "view-pc");
  document.body.classList.add("view-" + resolveView());
  $("bViewMenu").textContent = { auto: "👁️ Görünüm", phone: "📱 Telefon", tablet: "📟 Tablet", pc: "🖥️ PC" }[mode];
  document.querySelectorAll("#viewMenu button").forEach(b => b.classList.toggle("on", b.dataset.view === mode));
  applyScale(); applyListW(); applyToolbar(); fire("viewchange");
}
$("viewMenu").onclick = e => { const b = e.target.closest("button[data-view]"); if (b) { applyView(b.dataset.view); closeAll(); } };
addEventListener("resize", () => { if (viewPref === "auto") applyView("auto"); });

/* ---------- üst çubuk sırala / gizle (cihaz bazlı) ---------- */
const TB = [
  { id: "bList", label: "☰ Liste" }, { id: "bTuner", label: "🎙️ Akort" }, { id: "bBugs", label: "🐞 Hata Bildir" },
  { id: "bNb", label: "📒 Çalışma Defteri" }, { id: "bTheme", label: "🎨 Tema" }, { id: "bScale", label: "🔍 Boyut" }, { id: "bFocus", label: "🎯 Odak" },
  { id: "bKeys", label: "⌨️ Kısayollar" },
  { id: "bViewMenu", label: "👁️ Görünüm", locked: true }, { id: "bToolbarCfg", label: "🎛️ Sırala / Gizle", locked: true }, { id: "bOut", label: "🚪 Çıkış" }, { id: "bFull", label: "⛶ Tam Ekran" }
];
let tbPrefs = ls("akor.toolbarPrefs", {});
function tbCfg(mode = resolveView()) {
  const def = TB.map(x => x.id), s = tbPrefs[mode] || {};
  const order = Array.isArray(s.order) ? [...new Set([...s.order.filter(i => def.includes(i)), ...def])] : def;
  return { order, hidden: Array.isArray(s.hidden) ? s.hidden : [] };
}
function applyToolbar() {
  const { order, hidden } = tbCfg();
  order.forEach(id => { const el = $(id), m = TB.find(x => x.id === id); if (!el) return;
    el.classList.toggle("tbtn-hidden", !m.locked && hidden.includes(id)); $("top").insertBefore(el, $("bHideTop")); });
}
$("bToolbarCfg").onclick = () => {
  const mode = resolveView(), title = { phone: "📱 Telefon", tablet: "📟 Tablet", pc: "🖥️ PC" }[mode];
  const render = () => {
    const { order, hidden } = tbCfg(mode), keep = dlg.querySelector(".tbtn-cfg-list")?.scrollTop || 0;
    openDlg(`${dh(`🎛️ Üst Çubuk Düzeni (${title})`)}
      <div style="padding:8px 12px;font-size:12px;opacity:.8;text-align:center;border-bottom:1px solid var(--bd)">Sırayı ▲/▼ ile değiştir, görünmesini istemediklerinin tikini kaldır. Ayar cihaz görünümüne göre ayrı saklanır.</div>
      <div class="tbtn-cfg-list">${order.map((id, i) => { const m = TB.find(x => x.id === id);
        return `<div class="tbtn-cfg-row" data-tbid="${id}"><label style="display:flex;align-items:center;gap:8px;cursor:pointer;flex:1"><input type="checkbox" ${hidden.includes(id) ? "" : "checked"} ${m.locked ? "disabled" : ""}><span>${m.label} ${m.locked ? "<small style='opacity:.5'>(Sabit)</small>" : ""}</span></label>
        <div style="display:flex;gap:4px"><button class="mini-btn" data-act="up" ${i === 0 ? "disabled" : ""}>▲</button><button class="mini-btn" data-act="dn" ${i === order.length - 1 ? "disabled" : ""}>▼</button></div></div>`; }).join("")}</div>
      <div class="bar dlg-footer-sticky"><button id="tbReset">🔄 Varsayılana Dön</button><button class="on" onclick="this.closest('dialog').close()">Tamam</button></div>`);
    const list = dlg.querySelector(".tbtn-cfg-list"); list.scrollTop = keep;
    list.onclick = e => {
      const row = e.target.closest(".tbtn-cfg-row"); if (!row) return;
      const id = row.dataset.tbid, cfg = tbCfg(mode), act = e.target.dataset.act;
      if (e.target.type === "checkbox") { const h = new Set(cfg.hidden); e.target.checked ? h.delete(id) : h.add(id); tbPrefs[mode] = { order: cfg.order, hidden: [...h] }; }
      else if (act) { const i = cfg.order.indexOf(id), t = act === "up" ? i - 1 : i + 1; if (t < 0 || t >= cfg.order.length) return; [cfg.order[i], cfg.order[t]] = [cfg.order[t], cfg.order[i]]; tbPrefs[mode] = cfg; }
      else return;
      lset("akor.toolbarPrefs", tbPrefs); applyToolbar(); if (act) render();
    };
    $("tbReset").onclick = () => { delete tbPrefs[mode]; lset("akor.toolbarPrefs", tbPrefs); applyToolbar(); render(); showToast("Üst çubuk varsayılana döndü"); };
  };
  render();
};
$("bHideTop").onclick = () => { document.body.classList.add("top-hidden"); fire("viewchange"); };
$("bShowTop").onclick = () => { document.body.classList.remove("top-hidden"); fire("viewchange"); };

/* ---------- tam ekran ---------- */
$("bFull").onclick = async () => {
  try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); }
  catch { showToast("Bu tarayıcı tam ekranı desteklemiyor"); }
};
document.addEventListener("fullscreenchange", () => {
  $("bFull").classList.toggle("on", !!document.fullscreenElement);
  if (!document.fullscreenElement && focusFS) { focusFS = false; if (document.body.classList.contains("focus-mode")) setFocus(false); }   // Esc tam ekranı kapatınca Odak da kapanır
  fire("viewchange");
});

/* ---------- liste aç / kapa (klavyenin üstünde) ---------- */
const lp = $("listPanel");
function setList(open) { lp.classList.toggle("closed", !open); $("bList").classList.toggle("on", open); localStorage["akor.list"] = open ? 1 : 0; }
$("bList").onclick = () => setList(lp.classList.contains("closed"));
setList(resolveView() === "phone" ? false : localStorage["akor.list"] !== "0");   // telefonda liste kapalı başlar (klavyeyi örtmesin)

/* ---------- liste panelini kenarından boyutlandırma (PC/tablet ve telefon çekmecesi, ayrı kayıt) ---------- */
const listKey = () => resolveView() === "phone" ? "akor.listWp" : "akor.listW";
function setListW(w) {
  const de = document.documentElement; w = Math.round(w) + "px";
  if (resolveView() === "phone") de.style.setProperty("--phone-left-w", w);
  else { de.style.setProperty("--left-w", w); de.style.setProperty("--tablet-left-w", w); }
}
function applyListW() {                                   // görünüm değişince o görünümün kayıtlı genişliğini uygula
  ["--left-w", "--tablet-left-w", "--phone-left-w"].forEach(v => document.documentElement.style.removeProperty(v));
  const w = +localStorage[listKey()]; if (w) setListW(Math.max(220, w));
}
{
  const wrapEl = $("wrap"), grip = $("lpResize"); let cur = 0, lastTap = 0, moved = 0, sx = 0;
  grip.addEventListener("pointerdown", e => { e.preventDefault(); grip.setPointerCapture(e.pointerId); grip.classList.add("drag"); wrapEl.classList.add("dragging"); moved = 0; sx = e.clientX; });
  grip.addEventListener("pointermove", e => {
    if (!grip.classList.contains("drag")) return;
    const z = window.UIZ || 1, rc = wrapEl.getBoundingClientRect(), max = resolveView() === "phone" ? rc.width / z * .92 : Math.min(560, rc.width / z * .6);
    moved = Math.max(moved, Math.abs(e.clientX - sx)); cur = Math.max(220, Math.min(max, (e.clientX - rc.left) / z)); setListW(cur);
  });
  const reset = () => { localStorage.removeItem(listKey()); applyListW(); };
  const end = e => {
    if (!grip.classList.contains("drag")) return; grip.classList.remove("drag"); wrapEl.classList.remove("dragging");
    if (moved > 4) localStorage[listKey()] = Math.round(cur);
    else if (e.type === "pointerup") { const t = performance.now(); if (t - lastTap < 350) reset(); lastTap = t; }   // çift dokunma: sıfırla
  };
  grip.addEventListener("pointerup", end); grip.addEventListener("pointercancel", end);
}

/* ---------- hata bildirimi ---------- */
let bugs = ls("akor.bugs", {});
const bugBadge = () => { const n = Object.keys(bugs).length, b = $("bBugs");
  b.textContent = n ? `🐞 Hatalar (${n})` : "🐞 Hata Bildir"; b.style.color = n ? "#fbbf24" : ""; b.style.borderColor = n ? "#f59e0b" : ""; };
const bugRows = () => {
  const it = Object.entries(bugs).sort((a, b) => b[1].t - a[1].t);
  return it.length ? it.map(([id, b]) => `<div class="bug-card"><div style="flex:1;min-width:0"><div class="bug-meta">🕒 ${esc(b.d)}${b.s ? " • 🎼 " + esc(b.s) : ""}</div><div class="bug-text">${esc(b.x)}</div></div><button class="mini-btn danger" data-del="${id}">🗑️ Sil</button></div>`).join("")
    : `<div class="empty" style="padding:14px;text-align:center">Kayıtlı hata yok. 🎉</div>`;
};
$("bBugs").onclick = () => {
  openDlg(`${dh("🐞 Hata Bildirimi")}
    <div style="padding:12px;display:flex;flex-direction:column;gap:8px;border-bottom:1px solid var(--bd)">
      <textarea id="bugInp" rows="3" placeholder="Karşılaştığın hatayı yaz (örn: Telefonda Perde Kaydır penceresi taşıyor)..."></textarea>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">
        <button id="bugSave" class="on">➕ Gönder</button></div>
      </div>
    <div id="bugList" class="bug-list">${bugRows()}</div>`);
  $("bugSave").onclick = () => {
    const x = $("bugInp").value.trim(); if (!x) return showToast("Lütfen hatayı yaz");
    window.sendBug?.(x, $("name").value.trim() + " • " + resolveView());
    bugs[crypto.randomUUID()] = { x, s: $("name").value.trim(), t: Date.now(), d: new Date().toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" }) };
    lset("akor.bugs", bugs); bugBadge(); $("bugList").innerHTML = bugRows(); $("bugInp").value = "";
  };
  $("bugList").onclick = e => { const b = e.target.closest("[data-del]"); if (!b || !confirm("Bu hata kaydı silinsin mi?")) return;
    delete bugs[b.dataset.del]; lset("akor.bugs", bugs); bugBadge(); $("bugList").innerHTML = bugRows(); };
};
bugBadge();

/* ---------- çalışma defteri ---------- */
let nb = ls("akor.nb", { recs: { "Genel Notlar": { left: "", right: "", split: false } }, active: "Genel Notlar", size: 15 });
const saveNb = () => lset("akor.nb", nb);
function renderNb() {
  if (!nb.recs[nb.active]) nb.active = Object.keys(nb.recs)[0] || (nb.recs["Genel Notlar"] = { left: "", right: "", split: false }, "Genel Notlar");
  const rec = nb.recs[nb.active];
  openDlg(`${dh(`📒 Çalışma Defteri — [${esc(nb.active)}]`)}
    <div class="bar"><div class="pill-group"><button id="nbZOut">A−</button><span>${nb.size}px</span><button id="nbZIn">A+</button></div>
      <button id="nbSplit" class="${rec.split ? "on" : ""}">📄 2 Sayfa Böl</button></div>
    <div class="nb-wrap"><div class="nb-side"><div style="display:flex;gap:4px"><button id="nbNew" class="on" style="flex:1">➕ Yeni</button><button id="nbCopy" style="flex:1">💾 Kopyala</button></div>
      <div class="nb-rec-list">${Object.keys(nb.recs).map(n => `<div class="nb-rec ${n === nb.active ? "sel" : ""}" data-rec="${esc(n)}"><span>📝 ${esc(n)}</span><span><span data-ren="${esc(n)}" style="padding:3px 5px">✎</span><span data-del="${esc(n)}" style="padding:3px 5px">🗑</span></span></div>`).join("")}</div></div>
      <div class="nb-main"><div class="nb-pages"><div id="nbLeft" class="nb-ed" contenteditable="true" data-ph="Notlarını buraya yaz...">${rec.left}</div>
      <div id="nbRight" class="nb-ed" contenteditable="true" style="display:${rec.split ? "block" : "none"}" data-ph="2. Sayfa...">${rec.right}</div></div></div></div>`, true);
  dlg.style.setProperty("--nb-size", nb.size + "px");
  const sync = () => { Object.assign(nb.recs[nb.active], { left: $("nbLeft").innerHTML, right: $("nbRight").innerHTML }); saveNb(); };
  $("nbLeft").oninput = $("nbRight").oninput = sync;
  $("nbZOut").onclick = () => { nb.size = Math.max(10, nb.size - 1); saveNb(); sync(); renderNb(); };
  $("nbZIn").onclick = () => { nb.size = Math.min(40, nb.size + 1); saveNb(); sync(); renderNb(); };
  $("nbSplit").onclick = () => { sync(); rec.split = !rec.split; saveNb(); renderNb(); };
  const addRec = (src) => { const n = (prompt("Defter adı:", src ? nb.active + " (kopya)" : "") || "").trim();
    if (!n) return; if (nb.recs[n]) return showToast("Bu isimde defter var");
    nb.recs[n] = src ? clone(nb.recs[nb.active]) : { left: "", right: "", split: false }; nb.active = n; saveNb(); renderNb(); };
  const clone = o => JSON.parse(JSON.stringify(o));
  $("nbNew").onclick = () => addRec(false); $("nbCopy").onclick = () => { sync(); addRec(true); };
  dlg.querySelector(".nb-rec-list").onclick = e => {
    const row = e.target.closest(".nb-rec"); if (!row) return; const n = row.dataset.rec;
    if (e.target.dataset.del) { if (Object.keys(nb.recs).length < 2) return showToast("Son defter silinemez");
      if (confirm(`'${n}' defteri silinsin mi?`)) { delete nb.recs[n]; if (nb.active === n) nb.active = Object.keys(nb.recs)[0]; saveNb(); renderNb(); } }
    else if (e.target.dataset.ren) { const m = (prompt("Yeni ad:", n) || "").trim(); if (!m || m === n || nb.recs[m]) return;
      nb.recs[m] = nb.recs[n]; delete nb.recs[n]; if (nb.active === n) nb.active = m; saveNb(); renderNb(); }
    else { sync(); nb.active = n; saveNb(); renderNb(); }
  };
};
$("bNb").onclick = renderNb;

/* ---------- akort (mikrofonla tuner, Repertuar ile aynı) ---------- */
function detectPitch(buf, sr) {
  let rms = 0;
  for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
  if (Math.sqrt(rms / buf.length) < 0.008) return 0; // sessizlik
  // YIN algoritması (55 - 1200 Hz)
  const max = Math.floor(sr / 55), min = Math.floor(sr / 1200), n = buf.length - max;
  const d = new Float32Array(max + 1).fill(1);
  let sum = 0;
  for (let t = 1; t <= max; t++) {
    let s = 0;
    for (let i = 0; i < n; i++) { const x = buf[i] - buf[i + t]; s += x * x; }
    sum += s;
    d[t] = sum ? s * t / sum : 1;
  }
  let t = min;
  while (t < max && d[t] >= 0.15) t++;
  if (t >= max) return 0;
  while (t + 1 < max && d[t + 1] < d[t]) t++;
  const a = d[t - 1], b = d[t], c = d[t + 1], div = a - 2 * b + c;
  return sr / (t + (div ? (a - c) / (2 * div) : 0));
}

{
  const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const TR = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
  const STRINGS = [40, 45, 50, 55, 59, 64]; // E2 A2 D3 G3 B3 E4 (MIDI)
  const dlg = $("tunerDlg");
  let session = null;

  $("tnStrings").innerHTML = STRINGS.map(m =>
    `<span data-m="${m}">${NOTES[m % 12]}<sub>${Math.floor(m / 12) - 1}</sub></span>`).join("");

  const reset = msg => {
    $("tnNote").textContent = "–";
    $("tnOct").textContent = "";
    $("tnSub").innerHTML = "&nbsp;";
    $("tnHz").textContent = "— Hz";
    $("tnMsg").textContent = msg;
    $("tnNeedle").style.left = "50%";
    dlg.classList.remove("in-tune", "live");
    $("tnStrings").querySelectorAll("span").forEach(s => s.classList.remove("on"));
  };

  const show = f => {
    const exact = 69 + 12 * Math.log2(f / 440);
    const m = Math.round(exact), cents = Math.round((exact - m) * 100);
    const ok = Math.abs(cents) <= 5;
    $("tnNote").textContent = NOTES[m % 12];
    $("tnOct").textContent = Math.floor(m / 12) - 1;
    $("tnSub").textContent = `${TR[m % 12]} · ${Math.floor(m / 12) - 1}. oktav`;
    $("tnHz").textContent = `${f.toFixed(1)} Hz`;
    $("tnMsg").textContent = ok ? "✓ Akortlu" : cents < 0 ? `Pes (${cents} sent), teli sık` : `Tiz (+${cents} sent), teli gevşet`;
    $("tnNeedle").style.left = `${50 + Math.max(-50, Math.min(50, cents))}%`;
    dlg.classList.add("live");
    dlg.classList.toggle("in-tune", ok);
    $("tnStrings").querySelectorAll("span").forEach(s => s.classList.toggle("on", +s.dataset.m === m));
  };

  const stop = () => {
    if (!session) return;
    cancelAnimationFrame(session.raf);
    session.stream?.getTracks().forEach(t => t.stop());
    session.ctx.close();
    session = null;
  };

  $("bTuner").onclick = async () => {
    if (session) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || !navigator.mediaDevices?.getUserMedia) {
      showToast("Mikrofon için HTTPS ve güncel bir tarayıcı gerekli");
      return;
    }
    const s = session = { ctx: new AC() };
    try {
      s.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
      await s.ctx.resume();
    } catch (err) {
      stop();
      showToast(err.name === "NotAllowedError" ? "Mikrofon izni verilmedi. Tarayıcı ayarlarından izin ver." : "Mikrofon açılamadı");
      return;
    }
    const an = s.ctx.createAnalyser();
    an.fftSize = 4096;
    s.ctx.createMediaStreamSource(s.stream).connect(an);
    const buf = new Float32Array(an.fftSize);
    let hist = [], last = 0, heard = 0;
    reset("Bir tele vur…");
    dlg.showModal();
    const loop = now => {
      s.raf = requestAnimationFrame(loop);
      if (now - last < 60) return;
      last = now;
      an.getFloatTimeDomainData(buf);
      const f = detectPitch(buf, s.ctx.sampleRate);
      if (f) {
        // nota değiştiyse geçmişi sıfırla, ortanca değerle titremeyi azalt
        if (hist.length && Math.abs(Math.log2(f / hist[hist.length - 1])) > 0.08) hist = [];
        hist = [...hist, f].slice(-5);
        heard = now;
        show([...hist].sort((a, b) => a - b)[hist.length >> 1]);
      } else if (heard && now - heard > 1500) {
        heard = 0; hist = [];
        reset("Bir tele vur…");
      }
    };
    s.raf = requestAnimationFrame(loop);
  };

  $("tnClose").onclick = () => dlg.close();
  dlg.addEventListener("close", stop);
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  // Akort penceresi açıkken sitenin klavye kısayolları çalışmasın
  window.addEventListener("keydown", e => { if (dlg.open && e.key !== "Escape") e.stopPropagation(); }, true);
}

applyView(viewPref);
if (localStorage["akor.top"] === "0") document.body.classList.add("top-hidden");
})();
