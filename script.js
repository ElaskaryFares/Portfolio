/* ========== LOADER ========== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
  }, 2100);
});

/* ========== CUSTOM CURSOR ========== */
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animateCursor() {
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('a, button, .skill-card, .proj-card, .service-card, .social-link, .tech-chip').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '6px'; cursor.style.height = '6px';
    cursorRing.style.width = '52px'; cursorRing.style.height = '52px';
    cursorRing.style.borderColor = 'rgba(232,0,29,0.7)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '10px'; cursor.style.height = '10px';
    cursorRing.style.width = '36px'; cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'rgba(232,0,29,0.5)';
  });
});

/* ========== PARTICLES ========== */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize(); window.addEventListener('resize', resize);
class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W; this.y = Math.random() * H;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.4 + 0.05;
    this.color = Math.random() < 0.12 ? '#e8001d' : '#f5f3ef';
  }
  update() {
    this.x += this.speedX; this.y += this.speedY;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
  }
}
for (let i = 0; i < 110; i++) particles.push(new Particle());
function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ========== SCROLL REVEAL ========== */
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Animate skill bars
      const bar = e.target.querySelector('.skill-bar');
      if (bar) bar.style.width = bar.dataset.width + '%';
    }
  });
}, { threshold: 0.12 });
reveals.forEach(r => observer.observe(r));

// Also observe skill cards directly for bar animation
document.querySelectorAll('.skill-card').forEach(card => {
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      const bar = card.querySelector('.skill-bar');
      if (bar) setTimeout(() => bar.style.width = bar.dataset.width + '%', 200);
    }
  }, { threshold: 0.3 });
  io.observe(card);
});

/* ========== NAV ACTIVE STATE ========== */
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-item');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.id;
      navItems.forEach(n => {
        n.classList.toggle('active', n.dataset.section === id);
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => navObserver.observe(s));

/* ========== NAV SMOOTH SCROLL ========== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
