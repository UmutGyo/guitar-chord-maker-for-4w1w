import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, deleteDoc, getDocs, onSnapshot, writeBatch } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const app = initializeApp({ apiKey: "AIzaSyBj6fpdDPWYCHdA8pkayUwVDYM-gHJtqDI", authDomain: "gitar-repertuar.firebaseapp.com", projectId: "gitar-repertuar", appId: "1:68055404844:web:cd3ff91b3c4f0716f1dc89" });
const auth = getAuth(app), db = getFirestore(app), COL = "akor_chords";
const $ = id => document.getElementById(id), toast = m => window.showToast(m), copy = o => JSON.parse(JSON.stringify(o));
const idOf = n => encodeURIComponent(n), fail = e => alert("İşlem yapılamadı: " + e.message);
const blank = () => ({ start_fret: 1, string_states: ["", "", "", "", "", ""], dots: {}, barres: [] });
let chords = [], cur = null, d = blank(), finger = "1", erase = false, drag = null, hist = [], fut = [], cs = true, unsub;

/* ---- çizim (masaüstü uygulamasıyla aynı ölçüler) ---- */
const GX = 72, GY = 88, SG = 268 / 5, FG = 344 / 5, R = 17, font = s => `700 ${s}px "Segoe UI",sans-serif`;
const DARK = { card: "#141419", bd: "#27272F", fg: "#FFFFFF" };
function draw(c, data, name, col, edit) {
  const circle = (x, y, r, fill, stroke, dash) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.setLineDash(dash || []); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.6; c.stroke(); } c.setLineDash([]); };
  const text = (t, x, y, s, color, al = "center") => { c.fillStyle = color; c.font = font(s); c.textAlign = al; c.textBaseline = "middle"; c.fillText(t, x, y); };
  const line = (x1, y1, x2, y2, w, color) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = w; c.strokeStyle = color; c.stroke(); };
  const bar = (a, b, f, fill) => { c.beginPath(); c.roundRect(GX + a * SG - R, GY + (f - .5) * FG - R * .85, (b - a) * SG + 2 * R, R * 1.7, R * .85); c.fillStyle = fill; c.fill(); };
  c.beginPath(); c.roundRect(0, 0, 412, 480, 14); c.fillStyle = col.card; c.fill(); c.strokeStyle = col.bd; c.lineWidth = 1.5; c.stroke();
  text(name || "Akor", 206, 34, 29, col.fg);
  data.string_states.forEach((s, i) => { const x = GX + i * SG; if (s) text(s, x, GY - 18, 18, s === "O" ? "#22C55E" : "#EF4444"); else if (edit) circle(x, GY - 18, 9, null, "#71717A", [3, 3]); });
  for (let f = 0; f <= 5; f++) { const nut = !f && data.start_fret === 1; line(GX, GY + f * FG, GX + 268, GY + f * FG, nut ? 5.5 : 1.6, nut ? col.fg : "#6B7280"); }
  ["E", "A", "D", "G", "B", "e"].forEach((n, i) => { const x = GX + i * SG; line(x, GY, x, GY + 344, 2.6 - i * .28, "#9CA3AF"); text(n, x, GY + 364, 13, "#71717A"); });
  data.barres.forEach(b => { bar(b.from_s, b.to_s, b.fret, "#2563EB"); if (b.finger !== "•") text(b.finger, GX + (b.from_s + b.to_s) / 2 * SG, GY + (b.fret - .5) * FG, 15, "#fff"); });
  for (const [k, v] of Object.entries(data.dots)) { const [s, f] = k.split(",").map(Number), x = GX + s * SG, y = GY + (f - .5) * FG; circle(x, y, R, "#EF4444", "#FCA5A5"); if (v !== "•") text(v, x, y, 15, "#fff"); }
  if (data.start_fret > 1) text(data.start_fret + "fr", GX - R - 8, GY + FG / 2, 15, col.fg, "right");
}
const cv = $("cv"), cx = cv.getContext("2d");
function paint() {
  const k = Math.max(1, cv.clientWidth * (window.UIZ || 1) * devicePixelRatio / 412);
  cv.width = 412 * k; cv.height = 480 * k; cx.setTransform(k, 0, 0, k, 0, 0);
  const T = window.T; draw(cx, d, $("name").value, { card: T.sec, bd: T.bd, fg: T.fg }, true);
  if (drag && drag.a !== drag.b) { cx.fillStyle = "#3B82F699"; cx.fillRect(GX + Math.min(drag.a, drag.b) * SG, GY + (drag.f - .5) * FG - 12, Math.abs(drag.a - drag.b) * SG, 24); }
  $("title").textContent = $("name").value || "Akor";
}
new ResizeObserver(paint).observe(cv); addEventListener("themechange", paint);

/* ---- düzenleme ---- */
const snap = () => { hist.push(copy(d)); fut = []; };
const changed = () => { paint(); if (cur && $("name").value.trim() === cur) put(cur, d); };
function hit(e) {
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * 412 / r.width, y = (e.clientY - r.top) * 480 / r.height;
  const s = Math.round((x - GX) / SG), f = y < GY - 2 ? 0 : Math.ceil((y - GY) / FG);
  return s < 0 || s > 5 || f > 5 || y < GY - 36 ? null : { s, f };
}
function remove(s, f) { delete d.dots[s + "," + f]; d.barres = d.barres.filter(b => !(b.fret === f && b.from_s <= s && s <= b.to_s)); }
cv.oncontextmenu = e => e.preventDefault();
cv.onpointerdown = e => {
  const h = hit(e); if (!h) return; const del = erase || e.button === 2;
  if (!h.f) { snap(); d.string_states[h.s] = del ? "" : { "": "O", O: "X", X: "" }[d.string_states[h.s]]; return changed(); }
  if (del) { snap(); remove(h.s, h.f); return changed(); }
  drag = { a: h.s, b: h.s, f: h.f }; cv.setPointerCapture(e.pointerId);
};
cv.onpointermove = e => { const h = drag && hit(e); if (h) { drag.b = h.s; paint(); } };
cv.onpointercancel = () => { drag = null; paint(); };
cv.onpointerup = () => {
  if (!drag) return; const { a, b, f } = drag; drag = null; snap();
  if (a !== b) {
    const lo = Math.min(a, b), hi = Math.max(a, b);
    d.barres = d.barres.filter(x => x.fret !== f || x.to_s < lo || x.from_s > hi);
    for (let s = lo; s <= hi; s++) { delete d.dots[s + "," + f]; if (d.string_states[s] === "O") d.string_states[s] = ""; }
    d.barres.push({ fret: f, from_s: lo, to_s: hi, finger });
  } else { const k = a + "," + f; if (d.dots[k] === finger) delete d.dots[k]; else { d.dots[k] = finger; if (d.string_states[a] === "O") d.string_states[a] = ""; } }
  changed();
};
const fingers = ["1", "2", "3", "4", "T", "•"];
function pickFinger(f) { finger = f; [...$("fingers").children].forEach(b => b.classList.toggle("on", b.textContent === f)); }
$("fingers").innerHTML = fingers.map(f => `<button>${f}</button>`).join(""); pickFinger("1");
$("fingers").onclick = e => e.target.tagName === "BUTTON" && pickFinger(e.target.textContent);
const step = (from, to) => { if (!from.length) return; to.push(copy(d)); d = from.pop(); $("fret").value = d.start_fret; changed(); };
$("undo").onclick = () => step(hist, fut); $("redo").onclick = () => step(fut, hist);
$("clear").onclick = () => { snap(); d = { ...blank(), start_fret: d.start_fret }; changed(); };
$("erase").onclick = () => { erase = !erase; $("erase").classList.toggle("on", erase); };
$("fret").onchange = e => { snap(); d.start_fret = Math.max(1, Math.min(22, +e.target.value || 1)); e.target.value = d.start_fret; changed(); };
$("name").oninput = paint;

/* ---- liste ve bulut ---- */
const put = (name, data, order) => setDoc(doc(db, COL, idOf(name)), { name, order: order ?? chords.find(c => c.name === name)?.order ?? Date.now(), data: JSON.stringify(data) }).catch(fail);
function list() {
  const q = $("search").value, norm = s => cs ? s : s.toLocaleLowerCase("tr");
  const rows = chords.filter(c => norm(c.name.replace(/\(.*?\)/g, "")).includes(norm(q)));
  $("count").textContent = `(${chords.length})`;
  $("gList").replaceChildren(...rows.map(c => Object.assign(document.createElement("li"), { textContent: c.name, className: c.name === cur ? "sel" : "" })));
}
function open(name) {
  const c = chords.find(x => x.name === name); if (!c) return;
  cur = name; d = copy({ ...blank(), ...c.data }); delete d.name; hist = []; fut = [];
  $("name").value = name; $("fret").value = d.start_fret; list(); paint();
  $("gList").querySelector(".sel")?.scrollIntoView({ block: "nearest" });
}
$("gList").onclick = e => e.target.tagName === "LI" && open(e.target.textContent);
$("search").oninput = list; $("case").onclick = () => { cs = !cs; $("case").classList.toggle("on", cs); list(); };
$("new").onclick = () => { cur = null; d = blank(); hist = []; fut = []; $("name").value = ""; $("fret").value = 1; list(); paint(); $("name").focus(); };
$("save").onclick = () => { const n = $("name").value.trim(); if (!n) return toast("Lütfen bir akor adı yaz");
  if (n !== cur && chords.some(c => c.name === n) && !confirm(`'${n}' zaten var. Üzerine yazılsın mı?`)) return;
  cur = n; put(n, d); toast("Kaydedildi: " + n); };
$("rename").onclick = () => {
  const c = chords.find(x => x.name === cur); if (!c) return toast("Listeden bir akor seç");
  const n = prompt("Yeni ad:", cur)?.trim(); if (!n || n === cur) return; if (chords.some(x => x.name === n)) return toast("Bu isimde akor var");
  const b = writeBatch(db); b.set(doc(db, COL, idOf(n)), { name: n, order: c.order, data: JSON.stringify(c.data) }); b.delete(doc(db, COL, idOf(cur)));
  cur = n; $("name").value = n; b.commit().catch(fail); paint();
};
$("del").onclick = () => { if (!cur || !confirm(`'${cur}' herkes için silinsin mi?`)) return; const n = cur; $("new").onclick(); deleteDoc(doc(db, COL, idOf(n))).catch(fail); };
function writeMany(entries) { const b = writeBatch(db); entries.forEach(([n, data], i) => b.set(doc(db, COL, idOf(n)), { name: n, order: i + 1, data: JSON.stringify(data) })); return b.commit().catch(fail); }
$("sort").onclick = () => confirm("Liste herkes için A-Z sıralansın mı?") && writeMany(chords.map(c => [c.name, c.data]).sort((a, b) => a[0].localeCompare(b[0], "tr")));
function download(href, name) { Object.assign(document.createElement("a"), { href, download: name }).click(); }
$("export").onclick = () => download(URL.createObjectURL(new Blob([JSON.stringify(Object.fromEntries(chords.map(c => [c.name, c.data])), null, 2)])), "kayitli_akorlar.json");
$("import").onclick = () => $("importFile").click();
$("importFile").onchange = async e => {
  try { const all = Object.entries(JSON.parse(await e.target.files[0].text()));
    if (all.length && confirm(`${all.length} akor içe aktarılsın mı? Aynı isimliler güncellenir.`)) { await writeMany(all); toast("İçe aktarıldı"); } }
  catch { toast("Geçerli bir JSON dosyası değil"); }
  e.target.value = "";
};

/* ---- PNG, kolaj, repertuar, ses ---- */
function card(data, name) { const c = document.createElement("canvas"); c.width = 864; c.height = 1000; const x = c.getContext("2d"); x.fillStyle = "#0B0B0E"; x.fillRect(0, 0, 864, 1000); x.scale(2, 2); x.translate(10, 10); draw(x, data, name, DARK); return c; }
const safe = n => n.replace(/[<>:"/\\|?*]/g, "_") || "akor";
const savePng = (canvas, name) => download(canvas.toDataURL(), safe(name) + ".png");
$("png").onclick = () => savePng(card(d, $("name").value), $("name").value);
// Repertuar kütüphanesi için küçük görsel (localStorage yeri az tutsun)
function thumb(data, name) { const c = document.createElement("canvas"); c.width = 309; c.height = 360; c.getContext("2d").drawImage(card(data, name), 0, 0, 309, 360); return c.toDataURL("image/webp", .85); }
const inRep = async () => { const s = await getDocs(collection(db, "chord_pngs")); let lib = {}; try { lib = JSON.parse(localStorage.pngChordLib || "{}"); } catch {} return new Set([...s.docs.map(x => x.data().name), ...Object.keys(lib)]); };
async function sendMany(list) {
  try {
    const have = await inRep(), fresh = list.filter(c => !have.has(c.name));
    for (let i = 0; i < fresh.length; i += 400) {
      const b = writeBatch(db);
      fresh.slice(i, i + 400).forEach(c => b.set(doc(db, "chord_pngs", idOf(c.name)), { name: c.name, dataUrl: thumb(c.data, c.name) }));
      await b.commit();
    }
    $("dlg").close(); toast(`${fresh.length} akor eklendi, ${list.length - fresh.length} akor zaten vardı`);
  } catch (e) { fail(e); }
}
function picker(title, collage, send) {
  if (!chords.length) return toast("Kayıtlı akor yok");
  window.openDlg(`<div class="dh"><span>${title}</span><button onclick="this.closest('dialog').close()">✕</button></div><div class="pick">
    ${collage ? '<input id="pTitle" placeholder="Kolaj başlığı (isteğe bağlı)"><label class="chk">Sütun <input id="pCols" type="number" min="1" max="10" value="4" style="width:70px"></label>' : ""}
    <div class="bar"><button id="pAll">Tümünü Seç</button><button id="pNone">Temizle</button></div><div class="items"></div><button id="pGo" class="on">${send ? "Repertuara Gönder" : "PNG Kaydet"}</button></div>`);
  const box = document.querySelector("#dlg .items");
  box.append(...chords.map((c, i) => { const l = document.createElement("label"); l.className = "chk"; l.innerHTML = `<input type="checkbox" value="${i}">`; l.append(c.name); return l; }));
  const all = v => box.querySelectorAll("input").forEach(x => x.checked = v);
  $("pAll").onclick = () => all(true); $("pNone").onclick = () => all(false);
  $("pGo").onclick = async () => {
    const sel = [...box.querySelectorAll(":checked")].map(x => chords[x.value]); if (!sel.length) return toast("En az bir akor seç");
    if (send) return sendMany(sel);
    if (!collage) { for (const c of sel) { savePng(card(c.data, c.name), c.name); await new Promise(r => setTimeout(r, 350)); } return; }
    const t = $("pTitle").value.trim(), cols = Math.min(sel.length, Math.max(1, +$("pCols").value || 4)), rows = Math.ceil(sel.length / cols), th = t ? 176 : 0;
    const o = document.createElement("canvas"); o.width = 112 + cols * 904 - 40; o.height = 112 + th + rows * 1040 - 40;
    const x = o.getContext("2d"); x.fillStyle = "#0B0B0E"; x.fillRect(0, 0, o.width, o.height);
    if (t) { x.fillStyle = "#fff"; x.font = font(92); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, o.width / 2, 122, o.width - 112); }
    sel.forEach((c, i) => x.drawImage(card(c.data, c.name), 56 + i % cols * 904, 56 + th + Math.floor(i / cols) * 1040));
    savePng(o, t || "akor_kolaji");
  };
}
$("sendMany").onclick = () => picker("Toplu Gönder", false, true);
$("batch").onclick = () => picker("Toplu PNG", false); $("collage").onclick = () => picker("Kolaj Yap", true);
$("send").onclick = () => { const n = $("name").value.trim(); if (!n) return toast("Önce akora ad ver");
  setDoc(doc(db, "chord_pngs", idOf(n)), { name: n, dataUrl: thumb(d, n) }).then(() => toast("Repertuar kütüphanesine eklendi")).catch(fail); };
let ac;
$("play").onclick = () => {
  ac ||= new AudioContext(); ac.resume(); let i = 0;
  [40, 45, 50, 55, 59, 64].forEach((open_, s) => {
    if (d.string_states[s] === "X") return;
    const frets = [...Object.keys(d.dots).map(k => k.split(",").map(Number)).filter(k => k[0] === s).map(k => k[1]), ...d.barres.filter(b => b.from_s <= s && s <= b.to_s).map(b => b.fret)];
    const midi = open_ + (frets.length ? d.start_fret + Math.max(...frets) - 1 : 0), rate = ac.sampleRate, n = Math.round(rate / (440 * 2 ** ((midi - 69) / 12)));
    const buf = ac.createBuffer(1, rate * 2, rate), a = buf.getChannelData(0);
    for (let j = 0; j < a.length; j++) a[j] = j < n ? (Math.random() * 2 - 1) * .25 : (a[j - n] + a[j - n + 1]) * .498; // tel sentezi
    const src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination); src.start(ac.currentTime + i++ * .045);
  });
};

/* ---- kısayollar ---- */
$("bKeys").onclick = () => window.openDlg(`<div class="dh"><span>⌨️ Kısayollar</span><button onclick="this.closest('dialog').close()">✕</button></div><div class="pick">1–4: parmak • 5 / T: başparmak • 0 / . : nokta<br>↑ ↓: önceki / sonraki akor<br>F2: adlandır • Ctrl+S: kaydet<br>Ctrl+Z / Ctrl+Y: geri / ileri<br>9: odak modu • Boşluk: dinle</div>`);
addEventListener("keydown", e => {
  if (document.querySelector("dialog[open]") || $("app").style.display === "none") return;
  const k = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && "szy".includes(k)) { e.preventDefault(); return $({ s: "save", z: "undo", y: "redo" }[k]).click(); }
  if (e.target.matches("input,textarea,[contenteditable=true]") || e.ctrlKey || e.metaKey || e.altKey) return;
  const f = { 1: "1", 2: "2", 3: "3", 4: "4", 5: "T", t: "T", 0: "•", ".": "•" }[k];
  if (f) pickFinger(f);
  else if (k === "9") $(document.body.classList.contains("focus-mode") ? "bFocusOff" : "bFocus").click();
  else if (k === " " && !e.target.matches("button")) { e.preventDefault(); $("play").click(); }
  else if (k === "f2") $("rename").click();
  else if (k === "arrowup" || k === "arrowdown") {
    e.preventDefault(); const names = [...$("gList").children].map(x => x.textContent); if (!names.length) return;
    const i = names.indexOf(cur); open(names[Math.max(0, Math.min(names.length - 1, i + (k === "arrowup" ? -1 : 1)))]);
  }
});

/* ---- giriş ---- */
$("lf").onsubmit = async e => { e.preventDefault(); $("err").textContent = "";
  try { await signInWithEmailAndPassword(auth, $("em").value, $("pw").value); }
  catch { $("err").textContent = "Giriş başarısız: e-posta/şifre hatalı ya da yetkin yok."; } };
$("bOut").onclick = () => signOut(auth);
window.sendBug = (text, info) => setDoc(doc(db, "bugs", crypto.randomUUID()), { text, author: (auth.currentUser?.email || "Üye").split("@")[0], dateStr: new Date().toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" }), songName: "Akor Uygulaması: " + info, createdAt: Date.now() }).then(() => toast("Hata gönderildi")).catch(fail);
onAuthStateChanged(auth, u => {
  $("login").style.display = u ? "none" : "flex"; $("app").style.display = u ? "flex" : "none";
  unsub?.(); unsub = null; if (!u) return;
  unsub = onSnapshot(collection(db, COL), s => {
    chords = s.docs.map(x => { const v = x.data(); return { name: v.name, order: v.order, data: JSON.parse(v.data) }; }).sort((a, b) => a.order - b.order);
    list(); if (cur) { const c = chords.find(x => x.name === cur); if (c && !drag) { d = copy({ ...blank(), ...c.data }); delete d.name; $("fret").value = d.start_fret; paint(); } }
  }, e => alert("Akorlar okunamadı: " + e.message + "\nFirestore kurallarına akor_chords iznini ekle."));
});
