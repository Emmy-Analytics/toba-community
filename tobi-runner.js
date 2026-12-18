/* TOBI runtime test harness - loads the real site scripts in a DOM and runs
   the actual pipeline (contactAnswer -> persona -> smallTalk -> tobiReply).
   Deleted after testing (temporary QA runner, not part of the website). */
const fs = require('fs');
const path = require('path');
const { JSDOM } = (() => { try { return require('jsdom'); } catch (_) { return {}; } })() || {};

const rootDir = process.cwd();
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const dom = new JSDOM(html, { runScripts: 'outside-only', url: 'http://localhost:5500/index.html', pretendToBeVisual: true });
const { window } = dom;
// strip body animations/scripts from the parsed index markup that could loop
window.document.querySelectorAll('script').forEach(s => s.remove());

// minimal shims
window.matchMedia = window.matchMedia || (q => ({ matches: false, media: q, addEventListener() { }, removeEventListener() { }, addListener() { }, removeListener() { } }));
window.scrollTo = () => { };
// prevent infinite rAF/setInterval loops in the site's animation code
const _origSetInterval = window.setInterval.bind(window);
window.setInterval = (fn, ms, ...a) => (ms >= 1000 ? _origSetInterval(fn, ms, ...a) : 0);
const _origRaf = window.requestAnimationFrame.bind(window);
window.requestAnimationFrame = cb => 0;
window.indexedDB = { open() { return { set onupgradeneeded(v) { }, set onsuccess(v) { }, set onerror(v) { }, set onblocked(v) { } }; } };
window.HTMLCanvasElement.prototype.getContext = () => new Proxy({ canvas: {} }, { get: (t, k) => k in t ? t[k] : (k === 'getImageData' ? () => ({ data: [] }) : k === 'measureText' ? () => ({ width: 0 }) : typeof k === 'string' ? () => {} : undefined) });
window.sessionStorage.clear();

const i18n = fs.readFileSync(path.join(rootDir, 'i18n.js'), 'utf8');
const script = fs.readFileSync(path.join(rootDir, 'script.js'), 'utf8');
window.EV_META = {}; window.currentLang = 'id'; window.t = k => k; /* shims; real t() runs in browser */
try { window.eval(i18n); } catch (e) { console.log('I18N LOAD ERR:', e.message); }
try { window.eval(script); } catch (e) { console.log('SCRIPT LOAD ERR:', e.message); }

const P = window.tobiPersona, S = window.tobiSmallTalk;
if (!P) { console.log('FATAL: tobiPersona missing'); process.exit(1); }

const routes = [
  ['contactAnswer', window.__tobiContactProbe],
  ['persona', m => { const r = P.handle(m); return r ? 'persona:' + String(r).replace(/\s+/g, ' ').slice(0, 60) : null; }],
  ['smallTalk', m => { const r = S ? S(m) : null; return r ? 'small:' + String(r).replace(/\s+/g, ' ').slice(0, 50) : null; }],
  ['fallback', () => 'FALLBACK']
];
function route(m) {
  for (const [name, fn] of routes) {
    if (name === 'contactAnswer') continue;
    const r = fn(m);
    if (r) return r;
  }
  const err = window.__tobiErr;
  return 'FALLBACK' + (err ? '  [ERR: ' + err + ']' : '');
}

const testsID = ['Halo TOBI.', 'Kamu siapa?', 'Apa itu TOBA Community?', 'Apa bedanya Tobaladies dan Tobadeli?', 'Bagaimana cara gabung?', 'Berapa biaya membership?', 'Event berikutnya kapan?', 'Jadwal latihan di mana?', 'Ada maps-nya?', 'TOBA punya merchandise?', 'Ada foto kegiatan Tobadeli?', 'Bagaimana cara kerja sama?', 'Ada pantun?', 'Ada teka-teki?', 'Kasih petunjuk.', 'Aku menyerah.', 'Lagi dong.', 'Caranya gimana?', 'Latihan di mana?', 'Yang Tobaladies ada?', 'Ada kegiatan minggu ini?'];
const testsEN = ['Hello TOBI.', 'Who are you?', 'What is TOBA Community?', 'What is the difference between Tobaladies and Tobadeli?', 'How can I join?', 'How much is membership?', 'When is the next event?', 'Where do you practice?', 'Do you have a map?', 'Does TOBA have merchandise?', 'Can I see Tobadeli photos?', 'How can I collaborate?', 'Can you write a poem?', 'Tell me a riddle.', 'Give me a hint.', 'I give up.', 'Another one?', 'How does it work?', 'What about students?'];

function detectLang(s) { return /[^a-z ](id|apa|kamu|siapa|gimana|berapa|kapan|di mana|dimana|ada|cara|dong|ya|aku)/i.test(s) || /[à-ÿ]/i.test(s) ? 'ID?' : 'EN?'; }

console.log('=== ID ===');
testsID.forEach(m => console.log(m, '=>', route(m)));
console.log('=== EN ===');
testsEN.forEach(m => console.log(m, '=>', route(m)));

// language correctness of persona answers
function langOf(t) {
  const idw = (t.match(/\b(aku|kamu|yang|dan|apa|siapa|gimana|bisa|mau|ada|tanya|jawab|latihan|jadwal|biaya|harga|kami|yuk|yaa|nya)\b/gi) || []).length;
  const enw = (t.match(/\b(the|is|are|you|your|can|how|what|where|when|have|with|and|for|about|please|thanks)\b/gi) || []).length;
  return idw > enw ? 'ID' : 'EN';
}
console.log('=== LANG CHECK (persona answers) ===');
[...testsID, ...testsEN].forEach(m => {
  const r = P.handle(m);
  if (r) console.log(m.slice(0, 32).padEnd(34), '->', langOf(r), '|', String(r).replace(/\s+/g, ' ').slice(0, 55));
});
