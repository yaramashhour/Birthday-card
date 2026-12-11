/* ---------- floating stars, clouds, flowers ---------- */
const sky = document.getElementById('sky');
const M = matchMedia('(max-width:780px)').matches; // lighter on phones
const pal = ['#FF9D91', '#F02D3A', '#FFE1D9', '#B3132B'];
const rnd = (a, b) => a + Math.random() * (b - a);

const starSVG = c => `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 1l2.9 7.1L22 9l-5.5 4.9L18 21l-6-3.8L6 21l1.5-7.1L2 9l7.1-.9z" fill="${c}"/></svg>`;
const cloudSVG = `<svg viewBox="0 0 120 60" width="100%" height="100%"><path d="M30 55a20 20 0 010-40 26 26 0 0150-6 22 22 0 0112 46z" fill="#fff" opacity=".9"/></svg>`;
const flowerSVG = c => `<svg viewBox="0 0 40 40" width="100%" height="100%"><g fill="${c}">${[0,72,144,216,288].map(a => `<ellipse cx="20" cy="9" rx="6" ry="9" transform="rotate(${a} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="5" fill="#FFF8F5"/></svg>`;

function deco(html, cls, size, extra = {}) {
  const el = document.createElement('div');
  el.className = 'deco ' + cls;
  el.innerHTML = html;
  Object.assign(el.style, {
    left: rnd(0, 96) + '%', top: rnd(0, 96) + '%',
    width: size + 'px', height: size * (cls === 'cloud' ? .5 : 1) + 'px',
    '--d': rnd(6, 13) + 's', animationDelay: rnd(0, 6) + 's'
  }, extra);
  sky.appendChild(el);
}
for (let i = 0; i < (M ? 12 : 28); i++) deco(starSVG(pal[i % 3]), 'star', rnd(10, 26));
for (let i = 0; i < (M ? 4 : 7); i++)  deco(cloudSVG, 'cloud', rnd(110, 200));
for (let i = 0; i < (M ? 7 : 16); i++) deco(flowerSVG(pal[i % 4]), 'flower', rnd(20, 40));
for (let i = 0; i < (M ? 3 : 8); i++)  deco('<span style="font-size:20px">🤍</span>', 'heart', 20);

/* ---------- cake: blow the candles ---------- */
const cake = document.querySelector('.cake');
function confetti() {
  for (let i = 0; i < (M ? 35 : 70); i++) {
    const c = document.createElement('div');
    c.className = 'conf';
    c.textContent = ['🤍', '✨', '🌹', '⭐'][i % 4];
    Object.assign(c.style, {
      left: rnd(0, 100) + 'vw', fontSize: rnd(14, 28) + 'px',
      animationDuration: rnd(2.5, 5) + 's', animationDelay: rnd(0, 1) + 's'
    });
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 7000);
  }
}
cake.addEventListener('click', () => {
  cake.classList.toggle('out');
  if (cake.classList.contains('out')) confetti();
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- rose bouquet (generated) ---------- */
const bq = document.getElementById('bouquet');
function rose(cx, cy, r) {
  let s = `<g class="rose" style="animation-delay:${rnd(0, 3)}s">`;
  const layers = [[5, '#B3132B', 1, 0], [5, '#F02D3A', .8, 36], [4, '#B3132B', .58, 10], [3, '#F02D3A', .4, 50]];
  layers.forEach(([n, col, k, off]) => {
    for (let i = 0; i < n; i++) {
      const a = off + i * (360 / n);
      s += `<ellipse cx="${cx}" cy="${cy - r * k * .5}" rx="${r * k * .55}" ry="${r * k * .62}" fill="${col}" stroke="#FF9D91" stroke-width=".8" stroke-opacity=".6" transform="rotate(${a} ${cx} ${cy})"/>`;
    }
  });
  s += `<path d="M${cx - r * .14} ${cy}a${r * .14} ${r * .14} 0 1 1 ${r * .2} ${r * .1}" fill="none" stroke="#FFE1D9" stroke-width="2" stroke-linecap="round"/></g>`;
  return s;
}
const blooms = [[180, 110, 58], [105, 170, 46], [255, 170, 46], [150, 235, 38], [215, 235, 38]];
let svg = '';
blooms.forEach(([x, y]) => svg += `<path d="M${x} ${y} Q${180 + (x - 180) * .3} 330 180 385" stroke="#7d1020" stroke-width="5" fill="none" stroke-linecap="round"/>`);
[[150, 300, -30], [210, 305, 30], [130, 270, -55], [230, 275, 55]].forEach(([x, y, a]) =>
  svg += `<path d="M${x} ${y}q20-34 44 0q-22 30-44 0z" fill="#B3132B" opacity=".85" transform="rotate(${a} ${x} ${y})"/>`);
svg += `<path d="M120 350L180 330 240 350 180 392z" fill="#FFE1D9" stroke="#FF9D91" stroke-width="3"/>`;
blooms.forEach(([x, y, r]) => svg += rose(x, y, r || 40));
[[60, 80], [310, 90], [40, 250], [320, 260], [70, 330], [300, 340]].forEach(([x, y], i) =>
  svg += `<g transform="translate(${x} ${y}) scale(.6)">${flowerSVG(pal[i % 3]).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>`);
bq.innerHTML = svg;

/* ---------- music player: press the play button ---------- */
const YT_LINK = 'https://youtu.be/PpQ-KdhjQvw?si=jpJGqyycus1xYY5t';
let yt, timer, ready = false, want = false, mode = 'yt';
const btn = document.getElementById('playBtn'),
      vinyl = document.getElementById('vinyl'),
      bars = document.getElementById('bars'),
      seek = document.getElementById('seek'),
      tap = document.getElementById('tapTxt'),
      aud = document.getElementById('aud');

window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player('yt', {
    videoId: 'PpQ-KdhjQvw',
    width: 240, height: 240,
    playerVars: { playsinline: 1, controls: 0, rel: 0, modestbranding: 1 },
    events: {
      onReady: () => { ready = true; if (want) { want = false; yt.playVideo(); check(); } },
      onStateChange: e => { if (mode === 'yt') setPlaying(e.data === YT.PlayerState.PLAYING); },
      onError: () => fallback()
    }
  });
};
const cur = () => mode === 'yt' ? yt.getCurrentTime() : aud.currentTime;
const dur = () => mode === 'yt' ? yt.getDuration() : aud.duration;
function setPlaying(on) {
  vinyl.classList.toggle('playing', on);
  bars.classList.toggle('on', on);
  btn.textContent = on ? '❚❚' : '▶';
  tap.textContent = on ? 'playing… press to pause' : 'press play';
  clearInterval(timer);
  if (on) timer = setInterval(() => { const d = dur(); if (d) seek.value = (cur() / d) * 100; }, 500);
}
/* if YouTube refuses to play (embedding blocked, opened as a local file...), try song.mp3, then open YouTube */
function check() {
  setTimeout(() => {
    if (mode === 'yt' && yt.getPlayerState && [-1, 5].includes(yt.getPlayerState())) fallback();
  }, 4000);
}
function fallback() {
  if (mode === 'audio') return;
  mode = 'audio';
  aud.play().catch(() => {
    mode = 'yt';
    tap.textContent = 'opening YouTube…';
    window.open(YT_LINK, '_blank');
  });
}
aud.addEventListener('play', () => setPlaying(true));
aud.addEventListener('pause', () => setPlaying(false));
aud.addEventListener('ended', () => setPlaying(false));

btn.addEventListener('click', () => {
  if (mode === 'audio') { aud.paused ? aud.play() : aud.pause(); return; }
  if (typeof YT === 'undefined' || !YT.Player) { fallback(); return; }
  if (!ready) { want = true; tap.textContent = 'loading…'; setTimeout(() => { if (!ready) fallback(); }, 6000); return; }
  if (yt.getPlayerState() === YT.PlayerState.PLAYING) yt.pauseVideo();
  else { yt.playVideo(); check(); }
});
seek.addEventListener('input', () => {
  const d = dur(); if (!d) return;
  const t = (seek.value / 100) * d;
  mode === 'yt' ? yt.seekTo(t, true) : (aud.currentTime = t);
});

/* ---------- envelope: opens on click ---------- */
const scene = document.getElementById('scene'), env = document.getElementById('env');
const toggleEnv = () => {
  const o = scene.classList.toggle('open');
  env.setAttribute('aria-label', o ? 'Close the letter' : 'Open the letter');
};
env.addEventListener('click', toggleEnv);
env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleEnv(); } });

/* ---------- handsome meter: 0 -> 120% ---------- */
const fill = document.getElementById('fill'), pct = document.getElementById('pct');
new IntersectionObserver((es, o) => es.forEach(e => {
  if (!e.isIntersecting) return;
  o.disconnect();
  const t0 = performance.now(), dur = 3800;
  (function step(t) {
    const p = Math.min((t - t0) / dur, 1), k = 1 - Math.pow(1 - p, 3);
    fill.style.width = (k * 100) + '%';
    pct.textContent = Math.round(k * 120) + '%';
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}), { threshold: .6 }).observe(document.getElementById('hand'));
