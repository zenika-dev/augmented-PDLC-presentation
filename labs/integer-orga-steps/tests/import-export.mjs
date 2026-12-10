// Vérifie l'export / import JSON du kit et la vue Raconter hors artefact Claude.
// Usage : cd tests && npm install && npm test   (Chrome requis ; autre chemin : CHROME=/chemin/vers/chrome)
// Sert le dossier du POC sur un port libre, pilote un Chrome headless, écrit fixtures et captures dans tests/out/.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const OUT = path.join(HERE, 'out');
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(ROOT + path.sep) || f.startsWith(HERE) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/index.html`;
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const KEY = 'augmented-pdlc-kit-v1';
let ok = 0, ko = 0;
const check = (name, cond, extra = '') => { cond ? ok++ : ko++; console.log(`${cond ? 'OK ' : 'KO '} ${name}${extra ? ' — ' + extra : ''}`); };

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const ctx = await browser.newContext({ acceptDownloads: true, viewport: { width: 1400, height: 1000 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
// favicon.ico : le POC n'en a pas, Chrome le demande d'office ; seule erreur tolérée
page.on('console', m => { if (m.type() === 'error' && !/favicon\.ico$/.test(m.location().url || '')) errors.push(m.text()); });
page.on('dialog', d => { errors.push('native dialog: ' + d.message()); d.dismiss(); });

const state = () => page.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}'), KEY);
const file = (name, obj) => { const p = `${OUT}/${name}`; fs.writeFileSync(p, typeof obj === 'string' ? obj : JSON.stringify(obj)); return p; };
const importFile = async p => { await page.evaluate(() => { document.querySelector('#impFile').value = ''; }); await page.setInputFiles('#impFile', p); await page.waitForSelector('#dlg[open]'); };
const closeDlg = async () => { await page.click('#db [data-imp]:last-of-type'); };

await page.goto(BASE + '#diagnostic');
await page.waitForSelector('#export');

// 1. Export
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#export')]);
const exp = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
check('export : nom de fichier', /^augmented-pdlc-diagnostic-\d{4}-\d{2}-\d{2}-\d{4}\.json$/.test(dl.suggestedFilename()), dl.suggestedFilename());
check('export : en-tête kit/format', exp.kit === 'augmented-pdlc' && exp.format === 1 && !!exp.exportedAt);
check('export : uniquement hyp/client/names', Object.keys(exp).sort().join() === 'client,exportedAt,format,hyp,kit,names');
check('export : contient le scénario', Object.keys(exp.hyp).length > 0 && Object.keys(exp.client).length > 0, `${Object.keys(exp.hyp).length} hyp, ${Object.keys(exp.client).length} client`);
const expPath = file('export.json', exp);

// 2. Vider puis Remplacer : aller-retour identique
await page.click('#reset');
let s = await state();
check('vider : données effacées', !Object.keys(s.hyp).length && !Object.keys(s.client).length);
await importFile(expPath);
await page.screenshot({ path: `${OUT}/dialog-import.png` });
check('dialogue : résumé affiché', /étapes? en hypothèse/.test(await page.textContent('#db .lead')));
await page.click('[data-imp="replace"]');
s = await state();
check('remplacer : aller-retour identique', JSON.stringify(s.hyp) === JSON.stringify(exp.hyp) && JSON.stringify(s.client) === JSON.stringify(exp.client));
check('remplacer : dialogue fermé', !(await page.$('#dlg[open]')));

// 3. Fusion champ par champ
const head = { kit: 'augmented-pdlc', format: 1 };
await page.click('#reset');
await importFile(file('a.json', { ...head, hyp: { stories: { d: 1, note: 'Note A' } }, client: {}, names: { spec: 'Porteur A' } }));
await page.click('[data-imp="replace"]');
await importFile(file('b.json', { ...head,
  hyp: { stories: { d: 3, ia: 'oui', note: 'Note B' }, scen: { d: 2 } },
  client: { tests: { ia: 'non' } },
  names: { spec: 'Porteur B', context: 'Porteur C' } }));
await page.click('[data-imp="merge"]');
await page.waitForSelector('#dlg[open]');
const msg = await page.textContent('#db .lead');
await page.screenshot({ path: `${OUT}/dialog-fusion.png` });
s = await state();
check('fusion : douleur en place gardée', s.hyp.stories.d === 1, JSON.stringify(s.hyp.stories));
check('fusion : champ vide complété (IA)', s.hyp.stories.ia === 'oui');
check('fusion : notes ajoutées', s.hyp.stories.note === 'Note A\n— Note B');
check('fusion : étape nouvelle ajoutée', s.hyp.scen && s.hyp.scen.d === 2);
check('fusion : réponses équipe ajoutées', s.client.tests && s.client.tests.ia === 'non');
check('fusion : porteur en place gardé', s.names.spec === 'Porteur A');
check('fusion : porteur nouveau ajouté', s.names.context === 'Porteur C');
check('fusion : compte rendu', /5 données ajoutées\./.test(msg) && /2 conflits/.test(msg), msg);
await closeDlg();

// 3b. Re-fusion du même fichier : notes non dupliquées
await importFile(`${OUT}/b.json`);
await page.click('[data-imp="merge"]');
s = await state();
check('fusion répétée : pas de doublon de note', s.hyp.stories.note === 'Note A\n— Note B');
await closeDlg();

// 4. Fichiers invalides : refusés, rien ne change
const before = JSON.stringify(await state());
for (const [name, content, expect] of [
  ['bad.json', '{pas du json', /JSON lisible/],
  ['other.json', { kit: 'autre', format: 1 }, /ne vient pas/],
  ['v2.json', { ...head, format: 2 }, /Format de fichier/],
  ['big.json', JSON.stringify({ ...head, pad: 'x'.repeat(1100000) }), /1 Mo/],
]) {
  await importFile(file(name, content));
  const t = await page.textContent('#db .lead');
  check(`invalide (${name}) : refusé`, expect.test(t) && /Rien n'a été modifié/.test(t), t);
  await closeDlg();
}
check('invalides : état inchangé', JSON.stringify(await state()) === before);

// 5. Filtrage : étapes/rôles inconnus, valeurs hors bornes, HTML inerte
await page.click('#reset');
await importFile(file('dirty.json', { ...head,
  hyp: { stories: { d: 9, ia: 'peut-être', note: '<img src=x onerror="window.__pwn=1">' }, inconnue: { d: 2 }, __proto__x: { d: 1 } },
  client: [], names: { spec: 'x'.repeat(200), pirate: 'Nope', context: 42 } }));
await page.click('[data-imp="replace"]');
s = await state();
check('filtrage : valeurs hors bornes écartées', s.hyp.stories.d === undefined && s.hyp.stories.ia === undefined);
check('filtrage : étape inconnue écartée', !s.hyp.inconnue && !s.hyp.__proto__x);
check('filtrage : rôle inconnu / non texte écarté', !('pirate' in s.names) && !('context' in s.names));
check('filtrage : porteur tronqué à 80', s.names.spec.length === 80);
await page.click('[data-step="stories"]').catch(() => {});
await page.waitForTimeout(300);
check('filtrage : HTML jamais exécuté', !(await page.evaluate(() => window.__pwn)));

// 6. Vue Raconter hors artefact Claude
await page.click('#reset');
await page.goto(BASE + '#raconter');
await page.waitForFunction(() => ['ok', 'err'].includes(document.querySelector('#dstat')?.dataset.s) || /à jour/.test(document.querySelector('#dstat')?.textContent || ''), null, { timeout: 30000 }).catch(() => {});
const dstat = await page.textContent('#dstat');
check('raconter : deck chargé hors Claude', /à jour/.test(dstat), dstat.trim());
check('statut de synchro : Local', (await page.textContent('#sync')).trim() === 'Local');
await page.waitForTimeout(1500);
await page.screenshot({ path: `${OUT}/raconter.png` });
await page.goto(BASE + '#diagnostic');
await page.waitForSelector('#export');
await page.screenshot({ path: `${OUT}/diagnostic-toolbar.png`, clip: { x: 0, y: 0, width: 1400, height: 420 } });

check('aucune erreur JS ni dialogue natif', errors.length === 0, errors.join(' | '));

// 7. Ouverture par double-clic (file://) : le deck autonome démarre
const deckStat = async (pg, url) => {
  await pg.goto(url);
  await pg.waitForFunction(() => { const d = document.querySelector('#dstat'); return d && (d.dataset.s === 'ok' || d.dataset.s === 'err'); }, null, { timeout: 30000 }).catch(() => {});
  return (await pg.textContent('#dstat')).trim();
};
const FILE_URL = 'file://' + path.join(ROOT, 'index.html') + '#raconter';
const fpage = await ctx.newPage();
const ferrors = [];
fpage.on('pageerror', e => ferrors.push(e.message));
fpage.on('console', m => { if (m.type() === 'error') ferrors.push(m.text()); });
const fstat = await deckStat(fpage, FILE_URL);
check('file:// : deck chargé', /à jour/.test(fstat), fstat);
check('file:// : aucune erreur JS', ferrors.length === 0, ferrors.join(' | '));
await fpage.waitForTimeout(1500);
await fpage.screenshot({ path: `${OUT}/raconter-file.png` });
await fpage.close();

// 8. three.js injoignable : le kit le dit au lieu de rester bloqué
const off = await ctx.newPage();
await off.route('https://cdn.jsdelivr.net/**', r => r.abort());
const ostat = await deckStat(off, FILE_URL);
check('three.js injoignable : message d\'erreur affiché', /n'a pas pu démarrer/.test(ostat), ostat);
await off.close();
console.log(`\n${ok} OK, ${ko} KO`);
await browser.close();
server.close();
process.exit(ko ? 1 : 0);
