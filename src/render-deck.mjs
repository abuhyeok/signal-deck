import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentPath = process.env.DECK_CONTENT || process.env.CONTENT_JSON || 'content/presentation.json';
const outputPath = process.env.DECK_HTML || 'deck.html';
const content = JSON.parse(await readFile(resolve(root, contentPath), 'utf8'));
const css = await readFile(resolve(root, 'src/styles.css'), 'utf8');
const tokens = await readFile(resolve(root, 'src/generated-tokens.css'), 'utf8');
const webfont = JSON.parse(await readFile(resolve(root, 'tokens.json'), 'utf8')).type.webfont.value;
const iconNames = ['sparkles', 'lightbulb', 'layers-3', 'grid-3x3', 'route', 'image', 'chart-no-axes-combined', 'circle-check-big'];
const iconFiles = Object.fromEntries(await Promise.all(iconNames.map(async name => [name, await readFile(resolve(root, `assets/icons/${name}.svg`), 'utf8')])));
const icon = name => iconFiles[iconNames.includes(name) ? name : 'sparkles'];
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\n','<br>');
const chrome = (slide, index, inner) => `<section class="slide"><header class="meta"><span><i></i>${escape(slide.eyebrow)}</span><span>${String(index + 1).padStart(2,'0')}</span></header>${inner}<footer class="footer"><span>${escape(slide.note || content.meta.title)}</span><span>${escape(content.meta.title)} · ${escape(content.meta.year)}</span></footer></section>`;
const templates = {
  cover: (s,i) => chrome(s,i,`<main class="cover-body"><p class="eyebrow">${escape(s.eyebrow)}</p><h1 class="display">${escape(s.title)}</h1><p class="subtitle">${escape(s.subtitle)}</p></main>`),
  statement: (s,i) => chrome(s,i,`<main class="statement"><p class="eyebrow">${escape(s.eyebrow)}</p><h1 class="quote">${escape(s.title)}</h1><p class="emphasis">${escape(s.emphasis)}</p></main>`),
  cards: (s,i) => chrome(s,i,`<main><h1 class="title" style="margin-top:74px">${escape(s.title)}</h1><div class="cards" style="--card-count:${s.cards.length}">${s.cards.map((c,index)=>`<article class="card"><span class="label">${escape(c.label)}</span><span class="glyph">${icon(c.icon || ['lightbulb','layers-3','grid-3x3','chart-no-axes-combined'][index % 4])}</span><h3>${escape(c.title)}</h3><p>${escape(c.body)}</p></article>`).join('')}</div></main>`),
  process: (s,i) => chrome(s,i,`<main><h1 class="title" style="margin-top:74px">${escape(s.title)}</h1><div class="process" style="--step-count:${s.steps.length}">${s.steps.map((x,index)=>`<article class="step"><span class="label">${escape(x.label)}</span><span class="glyph">${icon(x.icon || (index === s.steps.length - 1 ? 'circle-check-big' : 'route'))}</span><h3>${escape(x.title)}</h3><p>${escape(x.body)}</p></article>`).join('')}</div></main>`),
  image: (s,i) => chrome(s,i,`<main class="image-layout"><div><p class="eyebrow">${escape(s.eyebrow)}</p><h1 class="title">${escape(s.title)}</h1><p class="lede">${escape(s.caption)}</p></div><img class="slide-image" src="${escape(s.image)}" alt="${escape(s.caption)}"></main>`)
};
const motion = `<script>(()=>{if(navigator.webdriver||matchMedia('print').matches||matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;document.documentElement.classList.add('motion');const pick='.eyebrow,.display,.title,.quote,.subtitle,.emphasis,.lede,.card,.step,.slide-image';document.querySelectorAll('.slide').forEach(sl=>{const kind=el=>el.matches('.eyebrow,.subtitle,.emphasis,.lede')?'fade':el.matches('.card')?'pop':el.matches('.step')?'fromLeft':el.matches('.slide-image')?'zoom':'rise';sl.querySelectorAll(pick).forEach((el,k)=>{el.classList.add('rise');el.style.setProperty('--anim',kind(el));if(el.matches('.slide-image'))el.classList.add('slow');el.style.setProperty('--d',(Math.min(k,12)*0.08).toFixed(2)+'s');});});const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{threshold:.4});document.querySelectorAll('.slide').forEach(sl=>io.observe(sl));})();</script>`;
const deck = content.slides.map((slide,index) => templates[slide.template](slide,index)).join('\n');
await writeFile(resolve(root, outputPath), `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${webfont}"><title>${content.meta.title}</title><style>${css}\n${tokens}</style></head><body data-theme="${content.meta.theme || 'dark'}">${deck}${motion}</body></html>`);
