// Arayüz dili: Türkçe metinleri seçilen dile çevirir (kullanıcının kendi kayıtlarına dokunmaz).
(() => {
const T = `E-posta|Email|メール|E-Mail|Correo
Şifre|Password|パスワード|Passwort|Contraseña
Giriş Yap|Sign In|ログイン|Anmelden|Iniciar sesión
Çıkış|Sign Out|ログアウト|Abmelden|Salir
Çıkış yap|Sign out|ログアウト|Abmelden|Cerrar sesión
Giriş başarısız: e-posta/şifre hatalı ya da yetkin yok.|Sign-in failed: wrong email/password or no access.|ログイン失敗：メールかパスワードが違うか、権限がありません。|Anmeldung fehlgeschlagen: falsche Daten oder keine Berechtigung.|Error de acceso: datos incorrectos o sin permiso.
Akor Boya|Paint Chords|コード着色|Akkorde färben|Pintar acordes
Boya|Paint|着色|Färben|Pintar
Hizala|Align|位置合わせ|Ausrichten|Alinear
Akorlar Paneli|Chord Panel|コードパネル|Akkordfeld|Panel de acordes
Tab Paneli|Tab Panel|タブ譜パネル|Tab-Feld|Panel de tablatura
Tümü|All|すべて|Alle|Todo
Prova|Rehearsal|リハーサル|Probe|Ensayo
Arpej|Arpeggio|アルペジオ|Arpeggio|Arpegio
Spotify Eşitle|Spotify Sync|Spotify同期|Spotify-Sync|Sincronizar Spotify
Henüz şarkı yok.|No songs yet.|曲はまだありません。|Noch keine Songs.|Aún no hay canciones.
Şarkı seçildiğinde kırmızı akorlar taranıp burada gösterilir.|Red chords appear here when you select a song.|曲を選ぶと赤いコードがここに表示されます。|Rote Akkorde erscheinen hier nach der Songauswahl.|Los acordes en rojo aparecen aquí al elegir una canción.
Toplu Gönder|Send Multiple|まとめて送る|Mehrere senden|Enviar varios
Toplu PNG|Batch PNG|一括PNG|PNG-Stapel|PNG por lotes
Kolaj Yap|Make Collage|コラージュ作成|Collage erstellen|Crear collage
Tümünü Seç|Select All|すべて選択|Alle wählen|Seleccionar todo
Hazır akorları indir|Download ready-made chords|コード集をダウンロード|Fertige Akkorde laden|Descargar acordes listos
Hazır gamları indir|Download ready-made scales|スケール集をダウンロード|Fertige Tonleitern laden|Descargar escalas listas
Lütfen bir akor adı yaz|Please enter a chord name|コード名を入力してください|Bitte Akkordnamen eingeben|Escribe un nombre de acorde
Önce akora ad ver|Name the chord first|先にコード名を付けてください|Erst Akkord benennen|Primero nombra el acorde
Repertuar kütüphanesine eklendi|Added to the repertoire library|ライブラリに追加しました|Zur Bibliothek hinzugefügt|Añadido a la biblioteca
Kayıtlı akor yok|No saved chords|保存したコードはありません|Keine Akkorde gespeichert|No hay acordes guardados
En az bir akor seç|Select at least one chord|コードを1つ以上選んでください|Mindestens einen Akkord wählen|Elige al menos un acorde
Liste A-Z sıralansın mı?|Sort the list A-Z?|A-Z順に並べ替えますか？|Liste A-Z sortieren?|¿Ordenar de la A a la Z?
İçe aktarıldı|Imported|読み込みました|Importiert|Importado
Geçersiz yedek dosyası.|Invalid backup file.|無効なバックアップです。|Ungültige Sicherungsdatei.|Copia no válida.
Gitar akort et (mikrofon)|Tune guitar (microphone)|チューニング（マイク）|Gitarre stimmen (Mikrofon)|Afinar (micrófono)
Akor listesini aç / kapa|Show / hide chord list|コード一覧の表示切替|Akkordliste ein/aus|Mostrar / ocultar acordes
Gam listesini aç / kapa|Show / hide scale list|スケール一覧の表示切替|Tonleiterliste ein/aus|Mostrar / ocultar escalas
Tam ekran aç / kapa|Toggle fullscreen|全画面切替|Vollbild ein/aus|Pantalla completa
Üst çubuğu gizle|Hide top bar|上部バーを隠す|Obere Leiste ausblenden|Ocultar barra
Alfabetik sırala|Sort alphabetically|アルファベット順|Alphabetisch sortieren|Ordenar alfabéticamente
Mod: Yarım Boya|Mode: Half Paint|モード：半分塗り|Modus: halb färben|Modo: medio color
Silgi: Kapalı|Eraser: Off|消しゴム：オフ|Radierer: aus|Borrador: no
Diagonal|Diagonal|斜め|Diagonal|Diagonal
Detaylı filtre|Advanced filter|詳細フィルター|Erweiterter Filter|Filtro avanzado
Sıralama|Sorting|並び順|Sortierung|Orden
Manuel (sürükle)|Manual (drag)|手動（ドラッグ）|Manuell (ziehen)|Manual (arrastrar)
Sırayı kaydet|Save order|順序を保存|Reihenfolge speichern|Guardar orden
Parantez Ekle|Add Bracket|かっこを追加|Klammer hinzufügen|Añadir paréntesis
Karşılaştırmayı Kapat|End Comparison|比較を終了|Vergleich beenden|Cerrar comparación
Liste|List|リスト|Liste|Lista
Akort|Tuner|チューナー|Stimmen|Afinar
Hata Bildir|Report Bug|不具合報告|Fehler melden|Informar error
Defter|Notebook|ノート|Notizbuch|Cuaderno
Tema|Theme|テーマ|Design|Tema
Boyut|Size|サイズ|Größe|Tamaño
Odak|Focus|集中|Fokus|Enfoque
Kısayollar|Shortcuts|ショートカット|Tastenkürzel|Atajos
Kısayol|Shortcut|ショートカット|Kürzel|Atajo
Görünüm|View|表示|Ansicht|Vista
Sırala|Sort|並べ替え|Sortieren|Ordenar
Menü|Menu|メニュー|Menü|Menú
Kayıtlı Akorlar|Saved Chords|保存したコード|Gespeicherte Akkorde|Acordes guardados
Kaydet|Save|保存|Speichern|Guardar
Yeni|New|新規|Neu|Nuevo
Adlandır|Rename|名前変更|Umbenennen|Renombrar
Sil|Delete|削除|Löschen|Eliminar
Yedekle|Backup|バックアップ|Sichern|Copia
İçe Aktar|Import|読み込み|Importieren|Importar
Akor|Chord|コード|Akkord|Acorde
Perde|Fret|フレット|Bund|Traste
Silgi|Eraser|消しゴム|Radierer|Borrador
Geri Al|Undo|元に戻す|Rückgängig|Deshacer
İleri Al|Redo|やり直し|Wiederholen|Rehacer
Temizle|Clear|クリア|Leeren|Limpiar
Dinle|Play|再生|Anhören|Escuchar
PNG Kaydet|Save PNG|PNG保存|PNG speichern|Guardar PNG
Toplu PNG|Batch PNG|一括PNG|PNG-Stapel|PNG por lotes
Kolaj|Collage|コラージュ|Collage|Collage
Repertuara Gönder|Send to Repertoire|レパートリーへ送る|Ins Repertoire|Enviar al repertorio
Akor ara...|Search chords...|コード検索...|Akkord suchen...|Buscar acorde...
Kapat|Close|閉じる|Schließen|Cerrar
Gitar Akor Stüdyosu|Guitar Chord Studio|ギターコードスタジオ|Gitarren-Akkordstudio|Estudio de acordes
Gitar Repertuar & Stüdyo|Guitar Repertoire & Studio|ギターレパートリー＆スタジオ|Gitarren-Repertoire & Studio|Repertorio y estudio
Gitar Gam Stüdyosu|Guitar Scale Studio|ギタースケールスタジオ|Gitarren-Tonleiterstudio|Estudio de escalas
Kaydır|Scroll|スクロール|Scrollen|Desplazar
Akorlar|Chords|コード|Akkorde|Acordes
Kütüphane|Library|ライブラリ|Bibliothek|Biblioteca
Gamlar|Scales|スケール|Tonleitern|Escalas
Sahne|Stage|ステージ|Bühne|Escenario
Daha Fazla|More|その他|Mehr|Más
Repertuar Listesi|Repertoire List|曲リスト|Repertoireliste|Repertorio
REPERTUVAR SEÇİN|SELECT A SONG|曲を選択|SONG WÄHLEN|ELIGE CANCIÓN
Repertuarda ara...|Search songs...|曲を検索...|Songs suchen...|Buscar canciones...
Yeni Şarkı Ekle|Add Song|曲を追加|Song hinzufügen|Añadir canción
Bilgi|Info|情報|Info|Info
Ritim|Rhythm|リズム|Rhythmus|Ritmo
Tür|Genre|ジャンル|Genre|Género
Sahne Kadrosu|Band Lineup|出演メンバー|Besetzung|Alineación
Senkronize|Sync|同期|Synchronisieren|Sincronizar
Şablon|Template|テンプレート|Vorlage|Plantilla
Ekran Süresi|Screen Timeout|画面点灯時間|Bildschirmzeit|Tiempo de pantalla
Çalışma Defteri|Practice Notebook|練習ノート|Übungsheft|Cuaderno de práctica
JSON İçe Aktar|Import JSON|JSON読み込み|JSON importieren|Importar JSON
Yedek İndir|Download Backup|バックアップ保存|Backup laden|Descargar copia
Kayıtlı Gamlar|Saved Scales|保存したスケール|Gespeicherte Tonleitern|Escalas guardadas
Hazır Gam|Preset Scale|プリセット|Vorlagen|Escala predefinida
Filtre|Filter|フィルター|Filter|Filtro
Notalar|Notes|音符|Noten|Notas
Hepsi|All|すべて|Alle|Todas
Renk|Color|色|Farbe|Color
Renkler ▾|Colors ▾|色 ▾|Farben ▾|Colores ▾
Listeye Kaydet|Save to List|リストに保存|In Liste speichern|Guardar en lista
Nota Boya|Paint Notes|音を塗る|Noten färben|Pintar notas
Perde Kaydır|Shift Frets|フレット移動|Bünde verschieben|Mover trastes
Parantez|Bracket|かっこ|Klammer|Paréntesis
Karşılaştır|Compare|比較|Vergleichen|Comparar
Oktavlar|Octaves|オクターブ|Oktaven|Octavas
İptal|Cancel|キャンセル|Abbrechen|Cancelar
Uygula|Apply|適用|Anwenden|Aplicar
Gam ara...|Search scales...|スケール検索...|Tonleiter suchen...|Buscar escala...`;
const LANGS = { tr: "Türkçe", en: "English", ja: "日本語", de: "Deutsch", es: "Español" };
let lang = "tr"; try { lang = localStorage.lang || "tr"; } catch {}
const col = Object.keys(LANGS).indexOf(lang);
const sel = document.createElement("select");
sel.title = "Dil / Language"; sel.style.width = "auto";
sel.innerHTML = Object.entries(LANGS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
sel.value = col < 0 ? "tr" : lang;
sel.onchange = () => { localStorage.lang = sel.value; location.reload(); };
(document.getElementById("top") || document.body).prepend(sel);
if (col < 1) return;
document.documentElement.lang = lang;
const map = new Map(T.split("\n").map(l => { const p = l.split("|"); return [p[0], p[col]]; }));
const SKIP = "#list, #ed, textarea, [contenteditable=true], script, style";
const tr = s => {
  const m = s.match(/^([^\p{L}]*)(.*?)([\s:]*)$/su);
  const n = s.match(/^(\d+) akor eklendi, (\d+) akor zaten vardı$/);
  if (n) return { en: `${n[1]} added, ${n[2]} already there`, ja: `${n[1]}件追加、${n[2]}件は登録済み`, de: `${n[1]} hinzugefügt, ${n[2]} schon vorhanden`, es: `${n[1]} añadidos, ${n[2]} ya estaban` }[lang];
  return m && map.has(m[2]) ? m[1] + map.get(m[2]) + m[3] : s;
};
function node(n) {
  const el = n.nodeType === 3 ? n.parentElement : n;
  if (!el || el.closest(SKIP)) return;
  if (n.nodeType === 3) {
    const v = tr(n.data);
    if (v === n.data) return;
    if (el.tagName === "OPTION" && !el.hasAttribute("value")) el.value = n.data;
    n.data = v; return;
  }
  for (const a of ["title", "placeholder"]) {
    const o = n.getAttribute?.(a); if (o && tr(o) !== o) n.setAttribute(a, tr(o));
  }
  n.childNodes.forEach(c => (c.nodeType === 1 || c.nodeType === 3) && node(c));
}
for (const k of ["alert", "confirm"]) { const f = window[k].bind(window); window[k] = m => f(tr(String(m))); }
node(document.body); document.title = tr(document.title);
new MutationObserver(ms => ms.forEach(m => m.type === "characterData" ? node(m.target) : m.addedNodes.forEach(c => (c.nodeType === 1 || c.nodeType === 3) && node(c))))
  .observe(document.body, { subtree: true, childList: true, characterData: true });
})();
