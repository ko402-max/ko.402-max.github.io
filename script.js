/* ============================================================
   KEREM OZDEMIR — Portfolio JS
   ============================================================ */

// ── Make all reveal elements visible immediately as fallback ──
// Then enhance with animation if IntersectionObserver works
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  
  if (!('IntersectionObserver' in window)) {
    // Fallback: just show everything
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

  els.forEach(el => observer.observe(el));

  // Safety net: after 2s, force-show anything still hidden
  setTimeout(() => {
    els.forEach(el => el.classList.add('visible'));
  }, 2000);
}

// ── Sticky nav ───────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('stuck', window.scrollY > 50);
}, { passive: true });

// ── Burger / mobile menu ─────────────────────────────────
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  burger.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Active nav highlight ──────────────────────────────────
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

if ('IntersectionObserver' in window) {
  const secObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--white)' : '';
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => secObserver.observe(s));
}

// ── Smooth cursor glow (desktop only) ────────────────────
if (window.matchMedia('(pointer: fine)').matches && window.innerWidth > 900) {
  const glow = document.createElement('div');
  Object.assign(glow.style, {
    position: 'fixed', width: '340px', height: '340px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(45,212,191,0.05) 0%, transparent 70%)',
    pointerEvents: 'none', zIndex: '998',
    transform: 'translate(-50%, -50%)',
  });
  document.body.appendChild(glow);

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let gx = mx, gy = my;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function raf() {
    gx += (mx - gx) * 0.07;
    gy += (my - gy) * 0.07;
    glow.style.left = gx + 'px';
    glow.style.top  = gy + 'px';
    requestAnimationFrame(raf);
  })();
}

// ── Init ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', initReveal);
