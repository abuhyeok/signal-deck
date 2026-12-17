import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const names = ['sparkles', 'lightbulb', 'layers-3', 'grid-3x3', 'route', 'image', 'chart-no-axes-combined', 'circle-check-big'];
await mkdir(resolve(root, 'assets/icons'), { recursive: true });
for (const name of names) {
  const svg = await readFile(resolve(root, `node_modules/lucide-static/icons/${name}.svg`), 'utf8');
  await writeFile(resolve(root, `assets/icons/${name}.svg`), svg);
}
