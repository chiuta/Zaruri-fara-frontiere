// Reîncărcare după sistem propriu + presetare: istoricul rămâne; istoricul respins se păstrează. Rulare: node tests/rules-reload.test.mjs
import {createRequire} from 'module'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')); await p.waitForTimeout(500);
const open = () => p.evaluate(() => window.ZFF_RULES.render());
await open();
await p.evaluate(() => window.ZFF_RULES.loadSystem({format: window.ZFF_RULES.state().sys.format, name: 'Al meu', vars: {}, rolls: [{id: 'a', label: 'A', type: 'sum', expr: '1d6'}]}));
await open();
await p.evaluate(() => { const s = document.querySelector('#rl-sys'); s.value = 'dnd'; s.dispatchEvent(new Event('change')); });
await p.evaluate(() => document.querySelector('#rules-box [id^="rl-roll"], #rules-box button.btn.primary').click()); await p.waitForTimeout(800);
const before = await p.evaluate(() => window.ZFF_RULES.state());
await p.reload(); await p.waitForTimeout(500); await open();
const after = await p.evaluate(() => window.ZFF_RULES.state());
const ok = before.hist.length > 0 && after.preset === 'dnd' && JSON.stringify(after.hist) === JSON.stringify(before.hist) && !errs.length;
console.log(ok ? 'ok' : 'FAIL', before.preset, before.hist.length, after.preset, after.hist.length, errs); await b.close(); process.exit(ok ? 0 : 1);
