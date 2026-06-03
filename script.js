/* ============================================
   Grupo Getsêmany — Efeitos & Interações
   ============================================ */

// ── Barra de progresso de scroll ─────────────
const progressBar = document.getElementById('scroll-progress');
const header      = document.getElementById('header');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total    = document.body.scrollHeight - window.innerHeight;
  header.classList.toggle('scrolled', scrolled > 40);
  if (progressBar) progressBar.style.width = (scrolled / total * 100).toFixed(2) + '%';
}, { passive: true });

// ── Menu mobile ──────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const nav        = document.getElementById('nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ── Nav link ativo no scroll ─────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('nav a[href^="#"]');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link =>
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id)
      );
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));

// ── Reveal ao rolar ───────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('[data-reveal]').forEach(el => {
  const dir = el.dataset.reveal;
  el.classList.add('reveal');
  if (dir === 'left')  el.classList.add('from-left');
  if (dir === 'right') el.classList.add('from-right');
  if (dir === 'scale') el.classList.add('scale-in');
  revealObserver.observe(el);
});

// Grids com stagger automático
document.querySelectorAll('.mvv-grid, .servicos-grid, .dif-grid').forEach(grid => {
  [...grid.children].forEach((child, i) => {
    if (!child.classList.contains('reveal')) {
      child.classList.add('reveal');
      child.style.transitionDelay = (i * 0.09) + 's';
      revealObserver.observe(child);
    }
  });
});

// ── Heading underline animada ────────────────
const headingObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('heading-visible');
      headingObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.35 });

document.querySelectorAll('.section-header h2').forEach(h => headingObserver.observe(h));

// ── Parallax suave no Hero ───────────────────
const heroContent = document.querySelector('.hero-content');
const heroBg      = document.querySelector('.hero-bg');

if (heroContent) {
  const heroHeight = () => document.querySelector('.hero').offsetHeight;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < heroHeight()) {
      const ratio = y / heroHeight();
      heroContent.style.transform = `translateY(${y * 0.22}px)`;
      heroContent.style.opacity   = Math.max(0, 1 - ratio * 1.6).toFixed(3);
      if (heroBg) heroBg.style.transform = `scale(1.04) translateY(${y * 0.1}px)`;
    }
  }, { passive: true });
}

// ── Tilt 3D nos cards ────────────────────────
(function tiltCards() {
  if (window.matchMedia('(hover: none)').matches) return;

  const TILT  = 7;
  const cards = document.querySelectorAll('.mvv-card, .servico-card, .dif-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transition = 'transform 0.08s ease, box-shadow 0.3s ease';
      card.style.transform  = `perspective(900px) rotateX(${-y * TILT}deg) rotateY(${x * TILT}deg) translateY(-5px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s ease, box-shadow 0.3s ease';
      card.style.transform  = '';
    });
  });
})();

// ── Botões magnéticos ────────────────────────
(function magneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) * 0.26;
      const y = (e.clientY - r.top  - r.height / 2) * 0.26;
      btn.style.transition = 'transform 0.1s ease, box-shadow 0.3s ease';
      btn.style.transform  = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transition = 'transform 0.4s ease, box-shadow 0.3s ease';
      btn.style.transform  = '';
    });
  });
})();

// ── Typewriter no hero-sub ───────────────────
(function typewriterHero() {
  const el = document.querySelector('.hero-sub');
  if (!el) return;
  const text = el.textContent.trim();
  el.textContent = '';
  el.style.opacity = '1';

  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  cursor.setAttribute('aria-hidden', 'true');

  let i = 0;
  setTimeout(() => {
    el.appendChild(cursor);
    const type = () => {
      if (i < text.length) {
        el.insertBefore(document.createTextNode(text[i]), cursor);
        i++;
        setTimeout(type, 38 + Math.random() * 24);
      } else {
        setTimeout(() => cursor.remove(), 2200);
      }
    };
    type();
  }, 1400);
})();

// ── Partículas douradas no Hero ──────────────
(function spawnParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const container = document.createElement('div');
  container.className = 'hero-particles';
  hero.prepend(container);

  const count = 16;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'hero-particle';
    const size  = Math.random() * 3.5 + 1.5;
    const left  = Math.random() * 100;
    const dur   = Math.random() * 15 + 11;
    const delay = Math.random() * 13;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${left}%;
      animation-duration:${dur}s;
      animation-delay:-${delay}s;
      opacity:0;
    `;
    container.appendChild(p);
  }
})();

// ── Scroll-to-top ────────────────────────────
(function scrollToTop() {
  const btn = document.createElement('button');
  btn.className = 'scroll-top';
  btn.setAttribute('aria-label', 'Voltar ao topo');
  btn.innerHTML = '<i class="fas fa-chevron-up" aria-hidden="true"></i>';
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ── Divisores decorativos entre seções ───────
(function sectionDividers() {
  const targets = ['#sobre', '#mvv', '#servicos', '#produtos', '#diferenciais', '#contato'];
  targets.forEach(sel => {
    const el = document.querySelector(sel);
    if (!el) return;
    const div = document.createElement('div');
    div.className = 'gt-divider';
    div.innerHTML = `<span class="gt-divider-icon"><i class="fas fa-diamond" aria-hidden="true"></i><i class="fas fa-diamond" aria-hidden="true"></i><i class="fas fa-diamond" aria-hidden="true"></i></span>`;
    el.before(div);
  });
})();
