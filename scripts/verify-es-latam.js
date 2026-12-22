#!/usr/bin/env node
/**
 * Verifies EzyBlocks Plus es-latam translation completeness and language configuration.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

// 1. Check locale/ contains only lang-es-latam.js
const localeFiles = fs.readdirSync(path.join(ROOT, 'locale')).sort();
if (localeFiles.length !== 1 || localeFiles[0] !== 'lang-es-latam.js') {
  console.error('Expected only locale/lang-es-latam.js, found:', localeFiles);
  process.exit(1);
}

// 2. Check src/locale.js registers only en and es-latam
const localeCtx = { modules: {}, SpriteMorph: { prototype: {} }, contains: (a, x) => a.includes(x) };
vm.createContext(localeCtx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src', 'locale.js'), 'utf8'), localeCtx, { filename: 'src/locale.js' });
const langs = localeCtx.SnapTranslator.languages();
if (JSON.stringify(langs) !== JSON.stringify(['en', 'es-latam'])) {
  console.error('Expected languages ["en","es-latam"], got:', langs);
  process.exit(1);
}

// 3. Check locale/lang-es-latam.js completeness
vm.runInContext(fs.readFileSync(path.join(ROOT, 'locale', 'lang-es-latam.js'), 'utf8'), localeCtx, { filename: 'locale/lang-es-latam.js' });
const dict = localeCtx.SnapTranslator.dict['es-latam'];
const metaKeys = new Set(['language_name', 'language_translator', 'translator_e-mail', 'last_changed']);
const entries = Object.entries(dict).filter(([k]) => !metaKeys.has(k));
const empty = entries.filter(([, v]) => !v || !String(v).trim());

console.log('Languages:', langs.map(l => `${l} (${localeCtx.SnapTranslator.languageName(l)})`).join(', '));
console.log(`es-latam entries: ${entries.length - empty.length}/${entries.length} translated (${empty.length} empty)`);

if (entries.length < 1400 || empty.length > 0) {
  console.error('Translation verification failed!');
  process.exit(1);
}
console.log('OK: EzyBlocks Plus locale verification passed.');
