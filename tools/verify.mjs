import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed (v002)', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v002');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  const dirNames = JSON.parse(read('tools/directory-names.json'));
  assert.equal(Object.keys(dirNames).length, 18);
  validateDirectoryNames(dirNames);
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="sv"[^>]*\bdata-region="SE"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msSickPayVal"/);
  assert.match(html, /id="msVabTotalVal"/);
  assert.match(html, /id="msNetLossVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual sv + en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const svKeys = Object.keys(messages.sv).sort();
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(enKeys, svKeys);
  assert.deepStrictEqual(zhKeys, svKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.sv[field], `Missing sv.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.sv[k] && messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('All 34 independent-hand-calculation Oracles match BOTH computeSeVabSjuklon AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeSeVabSjuklon(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, zero/negative/grouped/3-decimal SEK, invalid enums, and out-of-range integers', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, monthlySalarySek: '0' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlySalarySek: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlySalarySek: '500000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlySalarySek: '40,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlySalarySek: '40000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, sickWorkdays: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, sickWorkdays: '11' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, sickWorkdays: '2.5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, vabDays: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, vabDays: '121' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, relapseWithin5Days: 'yes' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, vabFormula: '80' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, applyTaxEstimate: '1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, taxRatePct: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, taxRatePct: '66' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeSeVabSjuklon(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('se-vab-sjuklon', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/se-vab-sjuklon/');
  assert.equal(shell.getCleanShareUrl('se-vab-sjuklon', { protocol: 'https:', origin: 'https://example.test', pathname: '/se-vab-sjuklon/' }), 'https://example.test/se-vab-sjuklon/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, vabFormula: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeSeVabSjuklon(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
