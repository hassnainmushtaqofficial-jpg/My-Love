/* ══════════════════════════════════════════════════════
   MIKUU'S BIRTHDAY SURPRISE — COMPLETE SCRIPT
   Author: Hassnain  |  Full Production Ready
══════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────
   STATE
───────────────────────────────────────── */
let currentPage = 1;
const TOTAL_PAGES = 8;
let heartInterval, complimentInterval, sparkleInterval;
let fireworksRunning = false;
let fireworksAnimId = null;
let confettiAnimId = null;
let confettiParticles = [];
let audioCtx = null;
let oscillators = [];
let isMusicPlaying = false;
let letterOpened = false;
let typewriterTimeout = null;
let giftOpened = false;
let reasonsRevealed = false;
let visBarAnimId = null;
let fwBalloonInterval = null;

/* ─────────────────────────────────────────
   LOADING
───────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  buildNavDots();
  buildGallery();
  buildReasons();
  buildMusicVisualizer();
  addCursorTrail();
  document.addEventListener('click', spawnClickHeart);
  startFloatingHearts();
  startSparkles();
  startComplimentLoop();
  setTimeout(hideLoading, 3000);
});

function hideLoading() {
  const ls = document.getElementById('loading-screen');
  ls.classList.add('fade-out');
  setTimeout(() => {
    ls.style.display = 'none';
    document.getElementById('music-player').classList.remove('hidden');
    showPage(1);
  }, 800);
}

/* ─────────────────────────────────────────
   PAGE NAVIGATION
───────────────────────────────────────── */
function goToPage(n) {
  if (n === currentPage) return;
  const dir = n > currentPage ? 1 : -1;
  const prev = document.getElementById(`page-${currentPage}`);
  const next = document.getElementById(`page-${n}`);
  if (!next) return;

  prev.classList.add(dir > 0 ? 'exit-up' : 'exit-down');
  prev.classList.remove('active');
  setTimeout(() => {
    prev.classList.remove('exit-up', 'exit-down');
    prev.style.visibility = 'hidden';
  }, 700);

  next.style.visibility = 'visible';
  next.classList.add(dir > 0 ? 'enter-down' : 'enter-up');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      next.classList.remove('enter-down', 'enter-up');
      next.classList.add('active');
    });
  });

  currentPage = n;
  updateNavDots();
  onPageEnter(n);
}

function showPage(n) {
  const page = document.getElementById(`page-${n}`);
  if (page) { page.classList.add('active'); updateNavDots(); onPageEnter(n); }
}

function onPageEnter(n) {
  stopFireworks();
  if (confettiAnimId) { cancelAnimationFrame(confettiAnimId); confettiParticles = []; }
  if (fwBalloonInterval) { clearInterval(fwBalloonInterval); fwBalloonInterval = null; }

  switch(n) {
    case 2: startConfetti(); break;
    case 3: if (!letterOpened) { /* wait for click */ } break;
    case 5: if (!reasonsRevealed) setTimeout(revealReasons, 400); break;
    case 6: break;
    case 7: startFireworks(); launchFwBalloons(); animateVisBars(); break;
    case 8: buildFinalStars(); break;
  }

  const compliments = [
    'Mikuu, your smile lights up the universe ✨',
    'Your eyes hold entire galaxies 🌌',
    'You are pure magic, Malaika 💫',
    'The world is beautiful because YOU exist 🌹',
    'Your voice is music to every soul 🎵',
    'You\'re the most precious thing in this world 💕',
    'Hassnain thinks you\'re irreplaceable ❤️',
    'Your hands are the warmest place on earth 🤍',
    'Your heart is made of gold, Mikuu ✨',
  ];
  if (n > 1) showCompliment(compliments[Math.floor(Math.random() * compliments.length)]);
}

/* ─────────────────────────────────────────
   NAV DOTS
───────────────────────────────────────── */
function buildNavDots() {
  const container = document.getElementById('nav-dots');
  for (let i = 1; i <= TOTAL_PAGES; i++) {
    const dot = document.createElement('div');
    dot.className = 'nav-dot' + (i === 1 ? ' active' : '');
    dot.title = `Page ${i}`;
    dot.onclick = () => goToPage(i);
    container.appendChild(dot);
  }
}
function updateNavDots() {
  document.querySelectorAll('.nav-dot').forEach((d, i) => {
    d.classList.toggle('active', i + 1 === currentPage);
  });
}

/* ─────────────────────────────────────────
   CUSTOM CURSOR TRAIL
───────────────────────────────────────── */
function addCursorTrail() {
  if (window.matchMedia('(pointer:coarse)').matches) return;
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
}

/* ─────────────────────────────────────────
   FLOATING HEARTS
───────────────────────────────────────── */
function startFloatingHearts() {
  heartInterval = setInterval(spawnHeart, 1200);
}
function spawnHeart() {
  const container = document.getElementById('hearts-container');
  const heart = document.createElement('div');
  heart.className = 'float-heart';
  const emojis = ['❤️','💕','💗','💓','💘','🌹','💝','✨','💖','🌸'];
  heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  const left = Math.random() * 100;
  const dur = 6 + Math.random() * 8;
  const drift = (Math.random() - 0.5) * 80;
  const rot = (Math.random() - 0.5) * 360;
  heart.style.cssText = `left:${left}%;font-size:${0.8 + Math.random() * 1.2}rem;--drift:${drift}px;--rot:${rot}deg;animation-duration:${dur}s;`;
  container.appendChild(heart);
  setTimeout(() => heart.remove(), dur * 1000);
}

/* ─────────────────────────────────────────
   SPARKLE PARTICLES
───────────────────────────────────────── */
function startSparkles() {
  sparkleInterval = setInterval(spawnSparkle, 300);
}
function spawnSparkle() {
  const container = document.getElementById('particles-container');
  const s = document.createElement('div');
  s.className = 'sparkle-particle';
  const colors = ['#ffd700','#ff6b9d','#fff','#e91e8c','#ffe066'];
  s.style.cssText = `
    left:${Math.random()*100}%;
    top:${Math.random()*100}%;
    background:${colors[Math.floor(Math.random()*colors.length)]};
    --tx:${(Math.random()-0.5)*100}px;
    --ty:${(Math.random()-0.5)*100}px;
    animation-duration:${1.5+Math.random()*2}s;
  `;
  container.appendChild(s);
  setTimeout(() => s.remove(), 3500);
}

/* ─────────────────────────────────────────
   CLICK HEARTS
───────────────────────────────────────── */
function spawnClickHeart(e) {
  const container = document.getElementById('click-hearts');
  const h = document.createElement('div');
  h.className = 'click-heart';
  const emojis = ['❤️','💕','✨','🌹','💝','💗'];
  h.textContent = emojis[Math.floor(Math.random()*emojis.length)];
  h.style.left = e.clientX + 'px';
  h.style.top = e.clientY + 'px';
  container.appendChild(h);
  setTimeout(() => h.remove(), 1000);
}

/* ─────────────────────────────────────────
   COMPLIMENTS
───────────────────────────────────────── */
const ALL_COMPLIMENTS = [
  'Mikuu, your smile lights up the universe ✨',
  'Your eyes hold entire galaxies 🌌',
  'You are pure magic, Malaika 💫',
  'The world is beautiful because YOU exist 🌹',
  'Your voice is music to every soul 🎵',
  'You\'re the most precious thing in this world 💕',
  'Your hands are the warmest place on earth 🤍',
  'Your heart is made of gold, Mikuu ✨',
  'Your thoughts make the world richer 💭',
  'Hassnain thinks you\'re irreplaceable ❤️',
  'You have the prettiest eyes in the universe 🌟',
  'Your laughter is the best sound ever 🎶',
  'You are someone\'s entire reason to smile 💖',
  'You\'re rarer than the rarest diamond 💎',
  'Even stars envy your shine, Mikuu 🌟',
];
let complimentIndex = 0;
function startComplimentLoop() {
  complimentInterval = setInterval(() => {
    showCompliment(ALL_COMPLIMENTS[complimentIndex % ALL_COMPLIMENTS.length]);
    complimentIndex++;
  }, 15000);
}
function showCompliment(text) {
  const toast = document.getElementById('compliment-toast');
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ─────────────────────────────────────────
   CONFETTI (Page 2)
───────────────────────────────────────── */
function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  confettiParticles = [];
  const colors = ['#ff6b9d','#e91e8c','#ffd700','#9c27b0','#fff','#ff4081','#ffe066','#ce93d8'];
  for (let i = 0; i < 180; i++) {
    confettiParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3,
      vy: 1 + Math.random() * 4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.2,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    });
  }
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiParticles.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.9;
      if (p.shape === 'rect') ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r * 0.6);
      else { ctx.beginPath(); ctx.arc(0,0,p.r/2,0,Math.PI*2); ctx.fill(); }
      ctx.restore();
      p.x += p.vx; p.y += p.vy; p.angle += p.spin;
      if (p.y > canvas.height) { p.y = -p.r; p.x = Math.random() * canvas.width; }
    });
    confettiAnimId = requestAnimationFrame(animate);
  }
  animate();
}

/* ─────────────────────────────────────────
   LOVE LETTER (Page 3)
───────────────────────────────────────── */
const LETTER_TEXT = `On this beautiful day, as you celebrate another year of your incredible life, I want you to know something from the depths of my heart.

Malaika — my sweet Mikuu — you are not just a name I say, you are a feeling. A feeling of warmth when it's cold. A feeling of home when I'm lost. A feeling of light when everything is dark.

Your eyes… they are not just eyes. They hold stories, dreams, and a kindness so rare this world barely deserves it. When you look at someone, they feel seen. Truly seen.

Your hands — gentle yet strong. Your voice — soft yet it echoes in every quiet moment. Your heart — so pure, so vast, that people feel better just by being near you.

You think in ways that amaze me. You feel in ways that inspire me. You exist in ways that make this world a better, softer, more beautiful place.

On your birthday, I don't just wish you happiness. I wish you the realization that you already ARE happiness — for everyone lucky enough to know you.

Thank you for being you. Thank you for existing. Thank you for making this world feel magical.

Happy Birthday, Mikuu. 🌹

Today, the universe itself celebrates you. ✨`;

function openLetter() {
  if (letterOpened) return;
  letterOpened = true;
  const flap = document.getElementById('envelope-flap');
  const envelope = document.getElementById('letter-envelope');
  const paper = document.getElementById('letter-paper');
  flap.classList.add('open');
  setTimeout(() => {
    envelope.classList.add('opened');
    setTimeout(() => {
      paper.classList.add('visible');
      startTypewriter();
    }, 400);
  }, 500);
}

function startTypewriter() {
  const el = document.getElementById('typewriter-text');
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'typewriter-cursor';
  el.appendChild(cursor);
  function type() {
    if (i < LETTER_TEXT.length) {
      el.insertBefore(document.createTextNode(LETTER_TEXT[i]), cursor);
      i++;
      const delay = LETTER_TEXT[i-1] === '\n' ? 200 : (LETTER_TEXT[i-1] === '.' || LETTER_TEXT[i-1] === ',' ? 80 : 28);
      typewriterTimeout = setTimeout(type, delay);
    } else {
      cursor.remove();
    }
  }
  type();
}

/* ─────────────────────────────────────────
   GALLERY (Page 4)
───────────────────────────────────────── */
const GALLERY_ITEMS = [
  { icon:'🌹', label:'Our First Hello', caption:'The day everything changed 💕' },
  { icon:'✨', label:'Your Smile', caption:'The most beautiful sight 🌟' },
  { icon:'💕', label:'Mikuu\'s Eyes', caption:'Galaxies in disguise 🌌' },
  { icon:'🎵', label:'Your Voice', caption:'Music that heals souls 🎶' },
  { icon:'🌸', label:'Your Laughter', caption:'The sweetest sound 🌸' },
  { icon:'💝', label:'Your Heart', caption:'Pure gold, pure love 💝' },
  { icon:'🌙', label:'Quiet Nights', caption:'Thinking of you always 🌙' },
  { icon:'⭐', label:'Your Dreams', caption:'I believe in every one 💫' },
  { icon:'🦋', label:'Your Spirit', caption:'Free, beautiful, magical 🦋' },
  { icon:'💖', label:'Forever Mikuu', caption:'Always & always ❤️' },
  { icon:'🌟', label:'Your Hands', caption:'Home in every touch 🤍' },
  { icon:'🎀', label:'Today & Always', caption:'Happy Birthday Malaika 🎂' },
];

function buildGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  GALLERY_ITEMS.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'gallery-item';
    div.innerHTML = `
      <div class="gallery-placeholder">
        <span class="ph-icon">${item.icon}</span>
        <span class="ph-label">${item.label}</span>
      </div>
      <div class="gallery-overlay">
        <span class="gallery-caption">${item.caption}</span>
      </div>`;
    div.style.animationDelay = `${i * 0.08}s`;
    div.addEventListener('click', () => openLightbox(item.icon, item.label, item.caption));
    grid.appendChild(div);
  });
}

function openLightbox(icon, title, caption) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  // Create a canvas "photo" as placeholder
  const canvas = document.createElement('canvas');
  canvas.width = 400; canvas.height = 400;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(200,200,0,200,200,200);
  grad.addColorStop(0,'#4a1060'); grad.addColorStop(1,'#0d0118');
  ctx.fillStyle = grad; ctx.fillRect(0,0,400,400);
  ctx.font = '100px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(icon, 200, 170);
  ctx.font = '700 22px Playfair Display, serif';
  ctx.fillStyle = '#ffd700'; ctx.fillText(title, 200, 310);
  ctx.font = 'italic 16px Cormorant Garamond, serif';
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillText(caption, 200, 345);
  img.src = canvas.toDataURL();
  cap.textContent = caption;
  lb.classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

/* ─────────────────────────────────────────
   REASONS (Page 5)
───────────────────────────────────────── */
const REASONS = [
  { num:'01', icon:'👁️', text:'Your eyes — they hold entire universes and speak louder than any words.' },
  { num:'02', icon:'🤝', text:'Your hands — warm, gentle, and feel like the safest place on earth.' },
  { num:'03', icon:'🎤', text:'Your voice — soft music that stays in the heart long after silence returns.' },
  { num:'04', icon:'💭', text:'Your thoughts — deep, beautiful, and unlike anyone else in this world.' },
  { num:'05', icon:'💖', text:'Your heart — a rare treasure of kindness, warmth, and pure love.' },
  { num:'06', icon:'😄', text:'Your smile — it could stop time and make the darkest day bright again.' },
  { num:'07', icon:'🌟', text:'Your strength — you carry storms with grace and still bloom beautifully.' },
  { num:'08', icon:'🧠', text:'Your mind — creative, wise, and endlessly fascinating to know.' },
  { num:'09', icon:'🌸', text:'Your spirit — free, magical, and lights up every room you enter.' },
  { num:'10', icon:'✨', text:'Simply YOU — Malaika, you are irreplaceable and deeply, completely loved.' },
];

function buildReasons() {
  const grid = document.getElementById('reasons-grid');
  if (!grid) return;
  REASONS.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.id = `reason-${i}`;
    card.innerHTML = `
      <div class="reason-num">${r.num}</div>
      <div class="reason-icon">${r.icon}</div>
      <p class="reason-text">${r.text}</p>`;
    grid.appendChild(card);
  });
}

function revealReasons() {
  if (reasonsRevealed) return;
  reasonsRevealed = true;
  REASONS.forEach((_, i) => {
    setTimeout(() => {
      const card = document.getElementById(`reason-${i}`);
      if (card) card.classList.add('revealed');
      if (i === REASONS.length - 1) {
        setTimeout(() => {
          const btn = document.getElementById('reasons-next-btn');
          if (btn) { btn.style.opacity = '1'; btn.style.pointerEvents = 'auto'; }
        }, 600);
      }
    }, i * 300);
  });
}

/* ─────────────────────────────────────────
   GIFT BOX (Page 6)
───────────────────────────────────────── */
function openGift() {
  if (giftOpened) return;
  giftOpened = true;
  const box = document.getElementById('gift-box');
  const msg = document.getElementById('gift-opened-msg');
  const btn = document.getElementById('gift-next-btn');
  const burst = document.getElementById('gift-burst');
  box.classList.add('opened');
  // Burst emojis
  const emojis = ['🌹','💕','✨','🌸','💝','⭐','🎊','🎉','💖','🌟','🦋','🎀'];
  let burstText = '';
  for (let i = 0; i < 8; i++) burstText += emojis[Math.floor(Math.random() * emojis.length)] + ' ';
  burst.textContent = burstText;
  setTimeout(() => {
    msg.classList.remove('hidden');
    // spawn extra hearts
    for (let i = 0; i < 20; i++) setTimeout(spawnHeart, i * 80);
    setTimeout(() => {
      btn.style.opacity = '1'; btn.style.pointerEvents = 'auto';
    }, 1500);
  }, 600);
}

/* ─────────────────────────────────────────
   FIREWORKS (Page 7)
───────────────────────────────────────── */
const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fwCanvas ? fwCanvas.getContext('2d') : null;
let fwParticles = [];

class FWParticle {
  constructor(x, y, color) {
    this.x = x; this.y = y; this.color = color;
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 6;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1; this.decay = 0.012 + Math.random() * 0.015;
    this.r = 2 + Math.random() * 2;
    this.gravity = 0.12;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    this.vy += this.gravity; this.vx *= 0.99;
    this.alpha -= this.decay;
  }
  draw(ctx) {
    ctx.save(); ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color; ctx.fill();
    ctx.restore();
  }
}

function launchFirework() {
  if (!fwCtx) return;
  const x = fwCanvas.width * (0.2 + Math.random() * 0.6);
  const y = fwCanvas.height * (0.1 + Math.random() * 0.5);
  const colors = [
    '#ff6b9d','#ffd700','#e91e8c','#fff','#9c27b0',
    '#ff4081','#ffe066','#00e5ff','#76ff03','#ff6e40',
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 80; i++) fwParticles.push(new FWParticle(x, y, color));
  // Central flash
  fwCtx.save();
  fwCtx.globalAlpha = 0.8;
  fwCtx.beginPath(); fwCtx.arc(x, y, 10, 0, Math.PI*2);
  fwCtx.fillStyle = color; fwCtx.fill();
  fwCtx.restore();
}

function fireworksLoop() {
  if (!fwCtx) return;
  fwCtx.fillStyle = 'rgba(0,0,0,0.18)';
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);
  fwParticles = fwParticles.filter(p => p.alpha > 0);
  fwParticles.forEach(p => { p.update(); p.draw(fwCtx); });
  fireworksAnimId = requestAnimationFrame(fireworksLoop);
}

let fwLaunchInterval;
function startFireworks() {
  if (!fwCanvas || fireworksRunning) return;
  fireworksRunning = true;
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
  fwCanvas.classList.add('active');
  fireworksLoop();
  launchFirework();
  fwLaunchInterval = setInterval(launchFirework, 700);
}
function stopFireworks() {
  if (!fireworksRunning) return;
  fireworksRunning = false;
  if (fireworksAnimId) cancelAnimationFrame(fireworksAnimId);
  if (fwLaunchInterval) clearInterval(fwLaunchInterval);
  if (fwCanvas) {
    fwCanvas.classList.remove('active');
    if (fwCtx) fwCtx.clearRect(0,0,fwCanvas.width,fwCanvas.height);
  }
  fwParticles = [];
}

/* ─────────────────────────────────────────
   FW BALLOONS
───────────────────────────────────────── */
function launchFwBalloons() {
  const container = document.getElementById('fw-balloons');
  if (!container) return;
  container.innerHTML = '';
  const emojis = ['🎈','🎈','🎈','🎊','🎉','💝','✨','🌸'];
  emojis.forEach((e, i) => {
    const b = document.createElement('span');
    b.className = 'fw-balloon';
    b.textContent = e;
    b.style.animationDelay = `${i * 0.4}s`;
    container.appendChild(b);
  });
  fwBalloonInterval = setInterval(() => {
    container.innerHTML = '';
    emojis.forEach((e, i) => {
      const b = document.createElement('span');
      b.className = 'fw-balloon';
      b.textContent = e;
      b.style.animationDelay = `${i * 0.4}s`;
      container.appendChild(b);
    });
  }, 5000);
}

/* ─────────────────────────────────────────
   MUSIC VISUALIZER
───────────────────────────────────────── */
function buildMusicVisualizer() {
  const container = document.getElementById('music-visualizer');
  if (!container) return;
  for (let i = 0; i < 28; i++) {
    const bar = document.createElement('div');
    bar.className = 'vis-bar';
    const h = 15 + Math.random() * 45;
    bar.style.height = h + 'px';
    bar.style.animationDuration = (0.3 + Math.random() * 0.5) + 's';
    bar.style.animationDelay = (Math.random() * 0.4) + 's';
    container.appendChild(bar);
  }
}
function animateVisBars() {
  const bars = document.querySelectorAll('.vis-bar');
  bars.forEach(bar => {
    setInterval(() => {
      bar.style.height = (10 + Math.random() * 50) + 'px';
    }, 200 + Math.random() * 300);
  });
}

/* ─────────────────────────────────────────
   FINAL STARS (Page 8)
───────────────────────────────────────── */
function buildFinalStars() {
  const container = document.getElementById('final-stars');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 80; i++) {
    const s = document.createElement('div');
    s.style.cssText = `
      position:absolute;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      width:${1 + Math.random()*3}px;
      height:${1 + Math.random()*3}px;
      border-radius:50%;
      background:white;
      opacity:${0.3 + Math.random()*0.7};
      animation:pulse-opacity ${1+Math.random()*3}s ease-in-out ${Math.random()*2}s infinite;
    `;
    container.appendChild(s);
  }
  // Easter egg on final rose
  const rose = document.querySelector('.final-rose-big');
  if (rose) {
    rose.addEventListener('click', () => {
      showCompliment('🌟 SECRET: "Malaika, you are my favourite reason to smile every day." — Hassnain 🌹');
      for (let i = 0; i < 30; i++) setTimeout(spawnHeart, i * 60);
    });
  }
}

/* ─────────────────────────────────────────
   MUSIC — Web Audio Synth
───────────────────────────────────────── */
const NOTES = [
  523.25,587.33,659.25,698.46,783.99,659.25,783.99,880,
  783.99,698.46,659.25,587.33,523.25,587.33,659.25,523.25,
];
const NOTE_DURATION = 0.45;

function initAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}
function playBirthdaySynth() {
  if (!audioCtx) return;
  oscillators.forEach(o => { try { o.stop(); } catch(e){} });
  oscillators = [];
  isMusicPlaying = true;
  updateMusicBtn();
  let t = audioCtx.currentTime + 0.05;
  function scheduleNotes(startTime) {
    NOTES.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass'; filter.frequency.value = 2000;
      osc.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
      osc.type = i % 3 === 0 ? 'sine' : i % 3 === 1 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      const noteStart = startTime + i * NOTE_DURATION;
      const noteEnd = noteStart + NOTE_DURATION * 0.85;
      gain.gain.setValueAtTime(0, noteStart);
      gain.gain.linearRampToValueAtTime(0.12, noteStart + 0.05);
      gain.gain.setValueAtTime(0.12, noteEnd - 0.05);
      gain.gain.linearRampToValueAtTime(0, noteEnd);
      osc.start(noteStart); osc.stop(noteEnd + 0.1);
      oscillators.push(osc);
      // Harmony
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.connect(gain2); gain2.connect(audioCtx.destination);
      osc2.type = 'sine'; osc2.frequency.value = freq * 1.5;
      gain2.gain.setValueAtTime(0, noteStart);
      gain2.gain.linearRampToValueAtTime(0.05, noteStart + 0.05);
      gain2.gain.linearRampToValueAtTime(0, noteEnd);
      osc2.start(noteStart); osc2.stop(noteEnd + 0.1);
      oscillators.push(osc2);
    });
    return startTime + NOTES.length * NOTE_DURATION + 0.5;
  }
  let nextStart = scheduleNotes(t);
  // Loop
  function loop() {
    if (!isMusicPlaying) return;
    const delay = (nextStart - audioCtx.currentTime) * 1000 - 200;
    setTimeout(() => {
      if (!isMusicPlaying) return;
      nextStart = scheduleNotes(audioCtx.currentTime + 0.05);
      loop();
    }, Math.max(delay, 100));
  }
  loop();
}

function stopMusic() {
  isMusicPlaying = false;
  oscillators.forEach(o => { try { o.stop(); } catch(e){} });
  oscillators = [];
  updateMusicBtn();
}

function updateMusicBtn() {
  const icon = document.querySelector('.music-icon');
  if (icon) icon.textContent = isMusicPlaying ? '⏸' : '♪';
}

document.getElementById('music-btn').addEventListener('click', () => {
  initAudio();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (isMusicPlaying) stopMusic();
  else playBirthdaySynth();
});

const volSlider = document.getElementById('volume-slider');
if (volSlider) {
  volSlider.addEventListener('input', e => {
    if (!audioCtx) return;
    // Dynamic gain via slider (approximate via oscillator gain on next play)
    // Store value for next note scheduling
    window._musicVolume = parseFloat(e.target.value);
  });
}

/* ─────────────────────────────────────────
   RESIZE HANDLER
───────────────────────────────────────── */
window.addEventListener('resize', () => {
  if (fwCanvas) { fwCanvas.width = window.innerWidth; fwCanvas.height = window.innerHeight; }
  const cc = document.getElementById('confetti-canvas');
  if (cc) { cc.width = window.innerWidth; cc.height = window.innerHeight; }
});

/* ─────────────────────────────────────────
   KEYBOARD NAVIGATION
───────────────────────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    if (currentPage < TOTAL_PAGES) goToPage(currentPage + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    if (currentPage > 1) goToPage(currentPage - 1);
  } else if (e.key === 'Escape') {
    closeLightbox();
  }
});

/* ─────────────────────────────────────────
   TOUCH SWIPE
───────────────────────────────────────── */
let touchStartY = 0, touchStartX = 0;
document.addEventListener('touchstart', e => {
  touchStartY = e.touches[0].clientY;
  touchStartX = e.touches[0].clientX;
}, { passive: true });
document.addEventListener('touchend', e => {
  const dy = touchStartY - e.changedTouches[0].clientY;
  const dx = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(dx) > Math.abs(dy)) return; // horizontal swipe ignore
  if (Math.abs(dy) < 50) return;
  if (dy > 0 && currentPage < TOTAL_PAGES) goToPage(currentPage + 1);
  else if (dy < 0 && currentPage > 1) goToPage(currentPage - 1);
}, { passive: true });

/* ─────────────────────────────────────────
   EASTER EGGS — Hidden messages
───────────────────────────────────────── */
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx = 0;
document.addEventListener('keydown', e => {
  if (e.key === KONAMI[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === KONAMI.length) {
      konamiIdx = 0;
      showCompliment('🎊 EASTER EGG! "Mikuu, you are the best secret in Hassnain\'s heart!" 🎊');
      for (let i = 0; i < 40; i++) setTimeout(spawnHeart, i * 50);
    }
  } else konamiIdx = 0;
});

// Triple-tap anywhere launches surprise hearts
let tapCount = 0, tapTimer;
document.addEventListener('touchend', () => {
  tapCount++;
  clearTimeout(tapTimer);
  tapTimer = setTimeout(() => {
    if (tapCount >= 3) {
      showCompliment(ALL_COMPLIMENTS[Math.floor(Math.random() * ALL_COMPLIMENTS.length)]);
      for (let i = 0; i < 15; i++) setTimeout(spawnHeart, i * 70);
    }
    tapCount = 0;
  }, 500);
});

/* ─────────────────────────────────────────
   INIT COMPLETE
───────────────────────────────────────── */
console.log('%c🌹 Happy Birthday Mikuu! 🌹', 'font-size:24px;color:#ff6b9d;font-family:serif;');
console.log('%cWith all love from Hassnain 💕', 'font-size:16px;color:#ffd700;');
console.log('%c✨ Secret: Type the Konami code for a special surprise! ✨', 'font-size:12px;color:#9c27b0;');
