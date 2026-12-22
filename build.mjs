// Draws the two animated pictures in the README, each in a light and a dark version.
// Runs every day from .github/workflows/art.yml. Needs GITHUB_TOKEN to read the contribution calendar.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const USER = 'Lokesh-916';
const LINES = ['I build. I learn. I evolve', 'Creating what I wish existed', 'Data Science | CV | Agents', 'Built by Discipline, Powered by Curiosity'];
const W = 1200;

const THEMES = {
  light: { top: '#e9eef0', low: '#fbceaa', ink: '#111416', soft: '#4d565b', disc: ['#ff9a4a', '#ff4a0d'], glow: '#ff8a4a', rim: '#fff1e4', rimAt: 0.7, ridges: ['#e9b8a4', '#d5bfb8', '#c6cfd6', '#dde4e7', '#f1f3f2'], stars: false },
  dark: { top: '#06070a', low: '#241a0e', ink: '#f0ece4', soft: '#a9a69f', disc: ['#0a0b0f', '#050608'], glow: '#e0a336', rim: '#e0a336', rimAt: 0.75, ridges: ['#1e1a15', '#191815', '#141518', '#0f1115', '#0b0d10'], stars: true },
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
  const hills = layers.map(([y, a, s, sec], i) => `<path class="m" style="animation-duration:${sec}s" d="${ridge(y, a, s, h + 10)}" fill="${t.ridges[i]}" stroke="${t.rim}" stroke-opacity="${round(t.rimAt - i * 0.13)}" stroke-width="2"/>`);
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
  writeFileSync(`art/year-${name}.svg`, year(theme, weeks, calendar.totalContributions));
}
