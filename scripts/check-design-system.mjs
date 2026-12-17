import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const dark = JSON.parse(await readFile(resolve(root, 'tokens.json'), 'utf8'));
const light = JSON.parse(await readFile(resolve(root, 'themes/light.tokens.json'), 'utf8'));
for (const theme of [dark, light]) for (const name of ['canvas','surface','text','textMuted','line','accent']) assert.match(theme.color[name]?.value || '', /^#[0-9a-f]{6}$/i, `Missing or invalid ${name} token`);
for (const theme of ['dark','light']) { const gallery = JSON.parse(await readFile(resolve(root, `examples/template-gallery-${theme}.json`), 'utf8')); assert.deepEqual(gallery.slides.map(slide => slide.template), ['cover','statement','cards','process'], `${theme} gallery must cover every template`); }
console.log('✓ Design tokens are valid and both galleries cover all four templates.');
