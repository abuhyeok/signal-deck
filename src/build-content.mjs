import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const inputDir = process.env.INPUT_DIR || 'content';
const sourceFile = inputDir === 'content' ? 'source.md' : 'brief.md';
const inputPath = resolve(root, inputDir);
if (!inputPath.startsWith(`${root}/`) && inputPath !== root) throw new Error('INPUT_DIR must be inside this repository.');
const source = await readFile(resolve(inputPath, sourceFile), 'utf8');
const outputFile = resolve(root, process.env.CONTENT_JSON || 'content/presentation.json');
const lines = source.split(/\r?\n/);
const title = (lines.find(line => /^#\s+/.test(line)) || '# Untitled presentation').replace(/^#\s+/, '').trim();
const start = lines.findIndex(line => /^#\s+/.test(line)) + 1;
const sections = [];
let active = { heading: '', lines: [] };
for (const line of lines.slice(start)) {
  if (/^##\s+/.test(line)) { if (active.heading) sections.push(active); active = { heading: line.replace(/^##\s+/, '').trim(), lines: [] }; }
  else active.lines.push(line);
}
if (active.heading) sections.push(active);
const clean = values => values.map(x => x.trim()).filter(Boolean);
const intro = clean(lines.slice(start, lines.findIndex((line, i) => i >= start && /^##\s+/.test(line))));
const note = `Generated from ${inputDir}/${sourceFile}`;
const slides = [{ template: 'cover', eyebrow: 'AUTOMATED PRESENTATION', title, subtitle: intro.join(' ') || 'A presentation generated from a Markdown brief.', note }];
for (const section of sections) {
  const image = section.lines.map(line => line.match(/^!\[[^\]]*\]\(([^)]+)\)/)).find(Boolean)?.[1];
  const bullets = clean(section.lines.filter(line => /^[-*+]\s+/.test(line)).map(line => line.replace(/^[-*+]\s+/, '')));
  const numbered = clean(section.lines.filter(line => /^\d+[.)]\s+/.test(line)).map(line => line.replace(/^\d+[.)]\s+/, '')));
  const prose = clean(section.lines.filter(line => !/^[-*+]\s+/.test(line) && !/^\d+[.)]\s+/.test(line))).join(' ');
  if (image) {
    slides.push({ template: 'image', eyebrow: 'VISUAL', title: section.heading, caption: prose || 'Supporting visual', image: pathToFileURL(resolve(inputPath, image)).href, note });
  } else if (numbered.length >= 3 && numbered.length <= 5) {
    slides.push({ template: 'process', eyebrow: 'PROCESS', title: section.heading, note, steps: numbered.map((body, index) => ({ label: `STEP ${index + 1}`, title: body.split(/[.:—–]/)[0].slice(0, 35), body })) });
  } else if (bullets.length >= 2 && bullets.length <= 4) {
    slides.push({ template: 'cards', eyebrow: 'KEY POINTS', title: section.heading, note, cards: bullets.map((body, index) => ({ label: `0${index + 1}`, title: body.split(/[.:—–]/)[0].slice(0, 42), body })) });
  } else {
    slides.push({ template: 'statement', eyebrow: 'INSIGHT', title: section.heading, emphasis: prose || bullets.join(' '), note });
  }
}
await mkdir(dirname(outputFile), { recursive: true });
await writeFile(outputFile, `${JSON.stringify({ meta: { title, year: String(new Date().getFullYear()) }, slides }, null, 2)}\n`);
