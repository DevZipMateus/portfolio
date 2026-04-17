// ===========================
// PORTFÓLIO — script.js
// ===========================

// Scroll progress
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${(window.scrollY / total) * 100}%`;
}, { passive: true });

// Header scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Mobile nav
const menuToggle = document.getElementById('menuToggle');
const navMenu    = document.getElementById('navMenu');
const navClose   = document.getElementById('navClose');
const navOverlay = document.getElementById('navOverlay');
const navLinks   = document.querySelectorAll('.nav-link');

const openNav  = () => { navMenu.classList.add('open'); navOverlay.classList.add('show'); document.body.style.overflow = 'hidden'; menuToggle.classList.add('open'); };
const closeNav = () => { navMenu.classList.remove('open'); navOverlay.classList.remove('show'); document.body.style.overflow = ''; menuToggle.classList.remove('open'); };

menuToggle.addEventListener('click', openNav);
navClose.addEventListener('click', closeNav);
navOverlay.addEventListener('click', closeNav);
navLinks.forEach(l => l.addEventListener('click', closeNav));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// Active nav
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-desktop a');
new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-desktop a[href="#${entry.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: 0.4 }).observe && sections.forEach(s =>
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-desktop a[href="#${s.id}"]`);
      if (link) link.classList.add('active');
    }
  }, { threshold: 0.4 }).observe(s)
);

// Reveal on scroll
const revealEls = document.querySelectorAll('[data-reveal], [data-reveal="left"], [data-reveal="right"], .skill-card, .projeto-card');
new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.12 }).observe && revealEls.forEach(el =>
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      entries[0].target.classList.add('visible');
    }
  }, { threshold: 0.12 }).observe(el)
);

// Stagger para grids
const staggerGroups = [
  '.skills-grid .skill-card',
  '.projetos-grid .projeto-card'
];
staggerGroups.forEach(selector => {
  const parent = document.querySelector(selector.split(' ')[0]);
  if (!parent) return;
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll(selector).forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 100);
      });
      obs.disconnect();
    }
  }, { threshold: 0.1 });
  obs.observe(parent);
});

// Contador nas stats sobre
const statsObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.stat-n[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '+';
      const start = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(eased * target)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    statsObs.disconnect();
  });
}, { threshold: 0.5 });
const statsBox = document.querySelector('.sobre-stats');
if (statsBox) statsObs.observe(statsBox);

// Ripple
document.querySelectorAll('.btn-primary, .btn-ghost, .btn-header').forEach(btn => {
  btn.addEventListener('click', e => {
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const ripple = document.createElement('span');
    ripple.className = 'ripple-wave';
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size/2}px;top:${e.clientY - r.top - size/2}px`;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// Typing effect no hero
const phrases = [
  'Desenvolvedor Front-End',
  'Desenvolvedor Back-End',
  'Criador de Interfaces',
  'Especialista em Three.js'
];
const typedEl = document.getElementById('typed-text');
if (typedEl) {
  let pi = 0, ci = 0, deleting = false;
  const TYPE_SPEED = 80, DELETE_SPEED = 40, PAUSE = 1800;

  function type() {
    const current = phrases[pi];
    typedEl.textContent = deleting ? current.substring(0, ci--) : current.substring(0, ci++);
    let delay = deleting ? DELETE_SPEED : TYPE_SPEED;
    if (!deleting && ci > current.length) { delay = PAUSE; deleting = true; }
    else if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; delay = 300; }
    setTimeout(type, delay);
  }
  type();
}

// Formulário → email/WhatsApp
const form = document.getElementById('contatoForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome     = form.nome.value.trim();
    const email    = form.email.value.trim();
    const assunto  = form.assunto.value.trim();
    const mensagem = form.mensagem.value.trim();
    if (!nome || !email) { alert('Por favor, preencha nome e e-mail.'); return; }
    const texto = `Olá! Sou *${nome}* (${email}).\n${assunto ? 'Assunto: ' + assunto + '\n' : ''}${mensagem ? '\n' + mensagem : ''}`;
    window.open(`https://wa.me/5500000000000?text=${encodeURIComponent(texto)}`, '_blank');
  });
}
