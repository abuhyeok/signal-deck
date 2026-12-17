import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dark = JSON.parse(await readFile(resolve(root, 'tokens.json'), 'utf8'));
const light = JSON.parse(await readFile(resolve(root, 'themes/light.tokens.json'), 'utf8'));
const vars = values => Object.entries(values.color).map(([key, token]) => `--${key.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`)}:${token.value}`);
const css = (selector, values, extra = []) => `${selector}{${[...vars(values), ...extra].join(';')}}`;
await writeFile(resolve(root, 'src/generated-tokens.css'), `${css(':root', dark, [`--font:${dark.type.family.value}`])}\n${css('body[data-theme=light]', light)}\n`);
