/* Beynini Kandırabilir misin? — ortak yardımcılar (PSYC3204 kitinden uyarlandı) */
const Kit = (() => {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  function shuffle(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  }
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  const P = 'bkm.';
  function markDone(task) { store.set(P + 'done.' + task, true); }
  function isDone(task) { return !!store.get(P + 'done.' + task, false); }

  /* Google Form gönderimi: config.js içindeki FORM_CONFIG kullanılır.
     fields: { anahtar: 'seçenek metni' } — anahtarlar config.js'teki entries ile eşleşir. */
  function formReady() {
    const c = window.FORM_CONFIG;
    return !!(c && c.action && /^https:\/\/docs\.google\.com\/forms\//.test(c.action) && c.entries);
  }
  async function send(task, fields) {
    const key = P + 'sent.' + task;
    if (store.get(key, false)) return 'already';
    if (!formReady()) return 'off';
    const c = window.FORM_CONFIG;
    const body = new URLSearchParams();
    if (c.entries.task) body.append(c.entries.task, task);
    Object.entries(fields).forEach(([k, v]) => { if (c.entries[k] && v != null) body.append(c.entries[k], String(v)); });
    try {
      await fetch(c.action, { method: 'POST', mode: 'no-cors', body });
      store.set(key, true);
      return 'sent';
    } catch (e) { return 'error'; }
  }
  function sendNote(status) {
    if (status === 'sent') return 'Sonucun anonim olarak salonun verisine eklendi.';
    if (status === 'already') return 'Bu görevin sonucu bu telefondan daha önce gönderildi; tekrar yapman sorun değil, ama yalnızca ilk sonucun sayılır.';
    if (status === 'cvd') return 'Renk görme kutusunu işaretlediğin için sonucun salonun verisine eklenmedi.';
    if (status === 'off') return 'Veri gönderimi şu an kapalı; sonucun yalnızca bu telefonda görünüyor.';
    return 'Sonuç gönderilemedi (bağlantı sorunu olabilir). Sonucunu el kaldırarak paylaşabilirsin.';
  }

  /* Hareketli görsel uyarısı */
  function motionWarning(root, onGo) {
    root.innerHTML = `<div class="warnbox"><b>Uyarı: hareketli görsel</b>
      <p>Bu illüzyonda yanıp sönen noktalar var. Işığa duyarlı epilepsi ya da nöbet öykünüz, şiddetli migreniniz veya hareket hassasiyetiniz varsa bu görseli açmayın.</p>
      <div class="row"><button type="button" class="btn primary" data-go>Anladım, aç</button><a class="btn" href="index.html">Atla</a></div></div>`;
    root.querySelector('[data-go]').addEventListener('click', onGo);
  }

  function header(eyebrow, title, lead) {
    return `<header class="head"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</header>`;
  }
  const topbar = `<div class="topbar"><div class="topbar-in"><a class="back" href="index.html"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Ana sayfa</span></a></div></div>`;
  function median(a) {
    if (!a.length) return NaN;
    const s = a.slice().sort((x, y) => x - y), m = s.length >> 1;
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  return { esc, $, $$, shuffle, store, markDone, isDone, send, sendNote, formReady, motionWarning, header, topbar, median };
})();
Kit.ICON_OK = '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" style="fill:var(--good)"/><path d="M5.8 10.3l2.8 2.8 5.6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
Kit.ICON_NO = '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" style="fill:var(--crit)"/><path d="M6.8 6.8l6.4 6.4M13.2 6.8l-6.4 6.4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>';
/* Tam ekran sahne: içerik HTML'i, arka plan rengi, üst ipucu; kapatınca onClose */
Kit.stage = function (html, opts) {
  const o = Object.assign({ bg: '#808080', tip: '', tipColor: '#111', onClose: null }, opts || {});
  const el = document.createElement('div');
  el.className = 'full';
  el.style.background = o.bg;
  el.innerHTML = `<div class="inner" style="width:100%;height:100%;display:grid;place-items:center">${html}</div>
    <p class="tip" style="color:${o.tipColor}"></p>
    <button type="button" class="close">Kapat</button>`;
  document.body.appendChild(el);
  const tip = el.querySelector('.tip');
  const setTip = t => { tip.textContent = t || ''; };
  setTip(o.tip);
  try { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); } catch (e) { /* desteklenmiyor */ }
  const close = () => {
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); } catch (e) { /* yok */ }
    el.remove();
    if (o.onClose) o.onClose();
  };
  el.querySelector('.close').addEventListener('click', close);
  return { el, setTip, close, inner: el.querySelector('.inner') };
};
