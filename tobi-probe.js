const fs = require('fs'); const path = require('path');
const { JSDOM } = require('jsdom');
const html = fs.readFileSync('index.html', 'utf8');
const dom = new JSDOM(html, { runScripts: 'outside-only', url: 'http://localhost:5500/index.html', pretendToBeVisual: true });
const { window } = dom;
window.document.querySelectorAll('script').forEach(s => s.remove());
window.matchMedia = () => ({ matches: false, addEventListener() { } });
window.currentLang = 'id'; window.t = k => k; window.EV_META = {};
window.sessionStorage.clear();
window.setInterval = () => 0; window.requestAnimationFrame = () => 0;
window.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: (t, k) => k === 'getImageData' ? () => ({ data: [] }) : k === 'measureText' ? () => ({ width: 0 }) : () => { } });
try { window.eval(fs.readFileSync('i18n.js', 'utf8')); } catch (e) { console.log('i18n err', e.message); }
try { window.eval(fs.readFileSync('script.js', 'utf8')); } catch (e) { console.log('script err', e.message); }
const P = window.tobiPersona;
const probes = ['Apa itu TOBA Community?', 'What is TOBA Community?', 'Bagaimana cara kerja sama?', 'How can I collaborate?', 'Ada foto kegiatan Tobadeli?', 'Kasih petunjuk.', 'Berapa biaya membership?'];
for (const m of probes) {
  window.__tobiErr = null;
  const r = P.handle(m);
  console.log('Q:', m);
  console.log('  ->', r ? String(r).replace(/\s+/g, ' ').slice(0, 80) : 'NULL');
  console.log('  err:', window.__tobiErr, '| intentLog:', JSON.stringify((window.__intentLog || []).slice(-1)), '| handled:', JSON.stringify((window.__handledLog || []).slice(-1)));
}
