// Draws the pictures in the README, each in a light and a dark version.
// Runs every day from .github/workflows/art.yml. Needs GITHUB_TOKEN to read the contribution calendar.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const USER = 'Lokesh-916';
const LINES = ['I build. I learn. I evolve', 'Creating what I wish existed', 'Data Science | CV | Agents', 'Built by Discipline, Powered by Curiosity'];
const W = 1200;

const THEMES = {
  light: { top: '#e9eef0', low: '#fbceaa', ink: '#111416', soft: '#4d565b', disc: ['#ff9a4a', '#ff4a0d'], glow: '#ff8a4a', rim: '#fff1e4', rimAt: 0.7, ridges: ['#e6b9a6', '#a9b0a8', '#6b8780', '#2c4a43', '#f1f3f2'], stars: false },
  dark: { top: '#06070a', low: '#241a0e', ink: '#f0ece4', soft: '#a9a69f', disc: ['#0a0b0f', '#050608'], glow: '#e0a336', rim: '#e0a336', rimAt: 0.75, ridges: ['#241d13', '#1c1a14', '#13140f', '#0a0c0c', '#0f1216'], stars: true },
};

const b64 = (file) => readFileSync(new URL(`src/${file}`, import.meta.url)).toString('base64');
const FONTS = `@font-face{font-family:D;src:url(data:font/woff2;base64,${b64('display.woff2')})}@font-face{font-family:T;src:url(data:font/woff2;base64,${b64('text.woff2')})}`;
const round = (n) => Math.round(n * 10) / 10;

// Every wave repeats after W, so a ridge can slide sideways forever without a seam
function ridge(base, height, seed, bottom) {
  let d = '';
  for (let x = 0; x <= W * 2; x += 20) {
    const a = (x / W) * Math.PI * 2;
    const y = base - height * (Math.sin(a * 2 + seed) * 0.5 + Math.sin(a * 3 + seed * 2.7) * 0.3 + Math.sin(a * 5 + seed * 1.3) * 0.13);
    d += `${x ? 'L' : 'M'}${x} ${round(y)}`;
  }
  return `${d}V${bottom}H0Z`;
}

const frame = (h, title, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${h}" role="img" aria-label="${title}"><style>${FONTS}${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>${body}</svg>\n`;

function sky(t, h) {
  let stars = '';
  if (t.stars) for (let i = 0; i < 70; i++) {
    const r = (n) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5; return v - Math.floor(v); };
    stars += `<circle class="s" style="animation-delay:-${round(r(3) * 5)}s" cx="${round(r(1) * W)}" cy="${round(r(2) * h * 0.55)}" r="${round(0.7 + r(4))}"/>`;
  }
  return `<defs><linearGradient id="k" x2="0" y2="1"><stop stop-color="${t.top}"/><stop offset=".8" stop-color="${t.low}"/></linearGradient><linearGradient id="o" x2="0" y2="1"><stop stop-color="${t.disc[0]}"/><stop offset="1" stop-color="${t.disc[1]}"/></linearGradient><radialGradient id="g"><stop offset=".5" stop-color="${t.glow}" stop-opacity=".75"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient><clipPath id="r"><rect width="${W}" height="${h}" rx="36"/></clipPath></defs><rect width="${W}" height="${h}" fill="url(#k)"/><g fill="#fff">${stars}</g>`;
}

function banner(t) {
  const h = 624, step = 5, total = LINES.length * step;
  const css = `.n{font:236px D;letter-spacing:-12px;fill:${t.ink}}.l{font:34px D;letter-spacing:-.6px;fill:${t.ink};clip-path:inset(-20% 100% -20% 0);animation:type ${total}s infinite}
@keyframes type{0%{clip-path:inset(-20% 100% -20% 0);animation-timing-function:steps(28)}8%,21%{clip-path:inset(-20% 0 -20% 0);animation-timing-function:steps(20)}24%,100%{clip-path:inset(-20% 100% -20% 0)}}
.m{animation:slide linear infinite}@keyframes slide{to{transform:translateX(-${W}px)}}.s{animation:tw 5s ease-in-out infinite}@keyframes tw{50%{opacity:.25}}@media (prefers-reduced-motion:reduce){.l0{clip-path:none}}`;
  const layers = [[330, 34, 1, 150], [372, 32, 4, 115], [412, 28, 2, 90], [452, 24, 6, 70], [506, 14, 3, 52]];
  const hills = layers.map(([y, a, s, sec], i) => `<path class="m" style="animation-duration:${sec}s" d="${ridge(y, a, s, h + 10)}" fill="${t.ridges[i]}" stroke="${t.rim}" stroke-opacity="${round(t.rimAt - i * 0.13)}" stroke-width="2"/>${i > 0 && i < 4 ? `<path class="m" style="animation-duration:${sec}s" d="${pines(y, a, s, 26 + i * 22, 58 - i * 11)}" fill="${t.ridges[i]}"/>` : ''}`);
  const lines = LINES.map((l, i) => `<text class="l l${i}" style="animation-delay:${i * step}s" x="48" y="588">${l}</text>`).join('');
  return frame(h, `Lokesh. ${LINES.join('. ')}`, css, `<g clip-path="url(#r)">${sky(t, h)}<circle cx="820" cy="240" r="330" fill="url(#g)"/><circle cx="820" cy="240" r="186" fill="url(#o)" stroke="${t.rim}" stroke-width="${t.stars ? 4 : 0}"/><text class="n" x="40" y="232">Lokesh</text>${hills.join('')}<image x="530" y="116" width="640" height="419" xlink:href="data:image/webp;base64,${b64('trio.webp')}"/>${lines}</g>`);
}

function year(t, weeks, count) {
  const h = 300, floor = 262;
  // Soften the weekly totals into slopes a bike could ride
  const blur = weeks.map((_, i) => { let s = 0, w = 0; for (let k = -7; k <= 7; k++) { const g = Math.exp(-k * k / 9); s += (weeks[Math.min(Math.max(i + k, 0), weeks.length - 1)] ?? 0) * g; w += g; } return s / w; });
  const max = Math.max(...blur, 1), gap = W / (weeks.length - 1);
  const pts = blur.map((v, i) => [i * gap, floor - (v / max) ** 0.7 * 120 - 14]);
  // Catmull-Rom, so the slope never jumps
  const curve = (p) => p.reduce((d, [x, y], i) => {
    if (!i) return `M${round(x)} ${round(y)}`;
    const a = p[i - 2] ?? p[i - 1], b = p[i - 1], c = p[i + 1] ?? p[i];
    return `${d}C${round(b[0] + (x - a[0]) / 6)} ${round(b[1] + (y - a[1]) / 6)} ${round(x - (c[0] - b[0]) / 6)} ${round(y - (c[1] - b[1]) / 6)} ${round(x)} ${round(y)}`;
  }, '');
  const road = curve(pts), back = curve(pts.map(([x], i) => { const j = pts[pts.length - 1 - i][1]; return [x, floor - (floor - j) * 0.72 - 34]; }));
  const css = `.c{font:26px T;fill:${t.ink}}.s{animation:tw 5s ease-in-out infinite}@keyframes tw{50%{opacity:.25}}`;
  return frame(h, `${count} contributions in the last year, drawn as a mountain with a motorcycle riding over it`, css, `<g clip-path="url(#r)">${sky(t, h)}<circle cx="930" cy="120" r="150" fill="url(#g)"/><circle cx="930" cy="120" r="74" fill="url(#o)" stroke="${t.rim}" stroke-width="${t.stars ? 3 : 0}"/><path d="${back}V${h}H0Z" fill="${t.ridges[0]}"/><path d="${road}V${h}H0Z" fill="${t.ridges[2]}"/><path d="${road}" fill="none" stroke="${t.stars ? t.glow : '#ff4a0d'}" stroke-width="4"/><g><image x="-60" y="-93" width="120" height="94" xlink:href="data:image/webp;base64,${b64('rider.webp')}"/><animateMotion dur="26s" repeatCount="indefinite" rotate="auto" path="${road}"/></g><text class="c" x="40" y="52">${count} contributions in the last year</text></g>`);
}

// Pines standing on a ridge. Drawn twice, W apart, so they slide with it
function pines(base, height, seed, size, count) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const r = (n) => { const v = Math.sin((i + seed * 31) * 91.7 + n * 47.3) * 9631.7; return v - Math.floor(v); };
    if (r(4) < 0.25) continue;
    const x = ((i + r(1) * 0.8) / count) * W, a = (x / W) * Math.PI * 2, tall = size * (0.6 + r(2) * 0.6), w = tall * 0.2;
    const y = base - height * (Math.sin(a * 2 + seed) * 0.5 + Math.sin(a * 3 + seed * 2.7) * 0.3 + Math.sin(a * 5 + seed * 1.3) * 0.13) + 6;
    const at = (dx, up) => `${round(dx)} ${round(y - tall * up)}`;
    for (const o of [x, x + W]) d += `M${at(o, 1)}L${at(o + w * 0.5, 0.64)}L${at(o + w * 0.24, 0.64)}L${at(o + w * 0.8, 0.34)}L${at(o + w * 0.36, 0.34)}L${at(o + w, 0)}L${at(o - w, 0)}L${at(o - w * 0.36, 0.34)}L${at(o - w * 0.8, 0.34)}L${at(o - w * 0.24, 0.64)}L${at(o - w * 0.5, 0.64)}Z`;
  }
  return d;
}

const ICONS = JSON.parse(readFileSync(new URL('src/icons.json', import.meta.url), 'utf8'));
const icon = (name, x, y, size, fill) => `<path d="${ICONS[name]}" fill="${fill}" transform="translate(${round(x)} ${round(y)}) scale(${size / 24})"/>`;

// Every tool sits on its ring twice, so all of them are above the horizon at any time
const RINGS = [
  ['Python', 'PyTorch', 'LangChain', 'Hugging Face', 'FastAPI'],
  ['TensorFlow', 'scikit-learn', 'CrewAI', 'Ollama', 'OpenCV', 'React', 'TypeScript', 'Docker'],
  ['NumPy', 'Pandas', 'Flask', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Tailwind', 'Git', 'Linux'],
];
function stack(t) {
  const h = 640, cx = 600, cy = 610, dark = Boolean(t.stars);
  const css = `.t{font:19px T;fill:${t.ink};text-anchor:middle}.s{animation:tw 5s ease-in-out infinite}@keyframes tw{50%{opacity:.25}}.r{transform-origin:${cx}px ${cy}px;animation:go linear infinite}.i{transform-box:view-box;animation:go linear infinite reverse}@keyframes go{to{transform:rotate(360deg)}}`;
  const rings = RINGS.map((names, k) => {
    const R = 225 + k * 140, all = [...names, ...names], time = 90 + k * 45, way = k % 2 ? 'reverse' : 'normal', back = k % 2 ? 'normal' : 'reverse';
    const items = all.map((n, i) => {
      const a = (i / all.length) * Math.PI * 2, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
      return `<g class="i" style="transform-origin:${round(x)}px ${round(y)}px;animation-duration:${time}s;animation-direction:${back}"><circle cx="${round(x)}" cy="${round(y)}" r="34" fill="${dark ? '#1b1f24' : '#ffffff'}"/>${icon(n, x - 17, y - 17, 34, t.ink)}<text class="t" x="${round(x)}" y="${round(y + 56)}">${n}</text></g>`;
    }).join('');
    return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${t.ink}" stroke-opacity=".16" stroke-width="2"/><g class="r" style="animation-duration:${time}s;animation-direction:${way}">${items}</g>`;
  }).join('');
  return frame(h, `Tools I use: ${RINGS.flat().join(', ')}`, css, `<g clip-path="url(#r)">${sky(t, h)}<circle cx="${cx}" cy="${cy}" r="300" fill="url(#g)"/><circle cx="${cx}" cy="${cy}" r="120" fill="url(#o)" stroke="${t.rim}" stroke-width="${dark ? 3 : 0}"/>${rings}</g>`);
}

// MR. Video: clips go to two nodes, the results are merged, then a question is answered
function cluster(t) {
  const h = 470, hot = t.stars ? '#e0a336' : '#ff4a0d', on = '#1a0a03';
  const css = `.t{font:22px D;fill:${t.ink};text-anchor:middle}.u{font:21px T;fill:${t.ink};text-anchor:middle}.w{fill:none;stroke:${t.ink};stroke-opacity:.24;stroke-width:2.5}.q{fill:none;stroke:${t.ink};stroke-opacity:.5;stroke-width:2.5}.a{fill:none;stroke:${hot};stroke-width:6;stroke-linecap:round;stroke-dasharray:24 76;transform-box:fill-box;transform-origin:center;animation:go 3s linear infinite}@keyframes go{to{transform:rotate(360deg)}}`;
  const dot = (d, wait, time) => `<circle r="6" fill="${hot}"><animateMotion dur="${time}s" begin="-${wait}s" repeatCount="indefinite" path="${d}"/></circle>`;
  let out = '';
  for (let i = 0; i < 12; i++) {
    const y = 34 + i * 31, n = i < 6 ? 112 : 298, d = `M150 ${y + 11}C280 ${y + 11} 280 ${n} 390 ${n}`;
    out += `<rect x="70" y="${y}" width="80" height="22" rx="8" fill="${i % 5 === 2 ? hot : t.ink}" fill-opacity="${i % 5 === 2 ? 1 : 0.2}"/><path class="w" d="${d}"/>${dot(d, round((i * 0.77) % 3), 3)}`;
  }
  [112, 298].forEach((y, i) => {
    const d = `M510 ${y}C620 ${y} 600 205 710 205`;
    out += `<circle class="q" cx="450" cy="${y}" r="60"/><circle class="a" pathLength="100" cx="450" cy="${y}" r="60"/><text class="t" x="450" y="${y + 8}">Node ${i + 1}</text><path class="w" d="${d}"/>${[0, 0.7, 1.4].map((w) => dot(d, w + i * 0.35, 2.1)).join('')}`;
  });
  out += `<circle cx="770" cy="205" r="60" fill="${hot}"/><text class="t" x="770" y="213" style="fill:${on}">Reduce</text><path class="w" d="M830 205H960"/>${dot('M830 205H960', 0, 1.4)}<circle class="q" cx="1020" cy="205" r="60"/><text class="t" x="1020" y="213">Answer</text>`;
  out += [['10 second clips', 110], ['11B vision model on each', 450], ['One story', 770], ['Two closer looks', 1020]].map(([s, x]) => `<text class="u" x="${x}" y="438">${s}</text>`).join('');
  return frame(h, 'A long video is cut into clips, shared between two nodes, merged into one story, then used to answer a question', css, out);
}

// One row of technologies, with a logo when there is one
const TECH = {
  'mr-video': ['Python', 'Ollama', 'Meta:Llama 3.2 Vision', 'OpenCV', 'faster-whisper', 'Linux'],
  'case-diary': ['Python', 'FastAPI', 'Hindsight', 'gpt-oss-120b', 'Groq'],
  protoflow: ['LLM pipelines', 'Typed schemas'],
  sevasetu: ['React', 'TypeScript', 'FastAPI', 'Docker', 'EasyOCR', 'AWS Bedrock', 'Groq'],
  croporia: ['React', 'Express', 'MongoDB', 'FastAPI', 'LangChain', 'FAISS', 'Groq'],
  dehazing: ['PyTorch', 'Flask', 'U-Net', 'MiT-B3'],
};
function chips(t, items) {
  const wide = (s) => [...s].reduce((n, c) => n + (/[ilj.,\-1 ft]/.test(c) ? 0.33 : /[A-Z0-9mw]/.test(c) ? 0.68 : 0.55), 0) * 22;
  let x = 0;
  const body = items.map((s) => {
    const [logo, name] = s.includes(':') ? s.split(':') : [s, s], has = Boolean(ICONS[logo]), w = wide(name) + (has ? 74 : 40), at = x;
    x += w + 12;
    return `<rect x="${round(at)}" width="${round(w)}" height="50" rx="25" fill="${t.stars ? '#1f242a' : '#e9eeef'}"/>${has ? icon(logo, at + 18, 12, 26, t.ink) : ''}<text x="${round(at + (has ? 54 : 20))}" y="32.5" font-size="22" fill="${t.ink}">${name}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${round(x - 12)} 50" width="${Math.round((x - 12) * 0.72)}" role="img" aria-label="${items.map((s) => s.split(':').at(-1)).join(', ')}"><style>@font-face{font-family:T;src:url(data:font/woff2;base64,${b64('text.woff2')})}text{font-family:T}</style>${body}</svg>`;
}

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'content-type': 'application/json' },
  body: JSON.stringify({ query: `{user(login:"${USER}"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount}}}}}}` }),
});
const calendar = (await res.json()).data?.user?.contributionsCollection?.contributionCalendar;
if (!calendar) throw new Error(`Could not read the contribution calendar (${res.status})`);
const weeks = calendar.weeks.map((w) => w.contributionDays.reduce((s, d) => s + d.contributionCount, 0));

mkdirSync('art', { recursive: true });
for (const [name, theme] of Object.entries(THEMES)) {
  writeFileSync(`art/banner-${name}.svg`, banner(theme));
  writeFileSync(`art/stack-${name}.svg`, stack(theme));
  writeFileSync(`art/cluster-${name}.svg`, cluster(theme));
  for (const [slug, items] of Object.entries(TECH)) writeFileSync(`art/tech-${slug}-${name}.svg`, chips(theme, items));
  writeFileSync(`art/year-${name}.svg`, year(theme, weeks, calendar.totalContributions));
}
