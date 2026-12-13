// Motion + interaction layer. GSAP drives reveals, hero intro, tilt and parallax.
// Everything animated respects `prefers-reduced-motion`; interactions that are
// not motion (menu, filters, diagrams, copy button) always work.

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

// Placeholder highlighting for text injected from data-* attributes.
const phify = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\[([^\]]+)\]/g, '<span class="ph" title="Placeholder — edit in src/data">[$1]</span>');

/* ── Navigation: blur on scroll, progress bar, mobile menu, active section ── */
function initNav() {
  const nav = $('.nav');
  const bar = $('.progress span');
  const onScroll = () => {
    nav?.classList.toggle('is-scrolled', window.scrollY > 20);
    if (bar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? Math.min(window.scrollY / h, 1) : 0})`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const btn = $('.nav-toggle');
  const menu = $('#mobile-menu');
  if (btn && menu) {
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      menu.toggleAttribute('inert', !open);
    };
    set(false);
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) set(false);
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        set(false);
        btn.focus();
      }
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && set(false));
  }

  const sections = $$('[data-section]');
  if (sections.length) {
    const links = $$('[data-nav-link]');
    const dots = $$('[data-dot]');
    const setActive = (id) => {
      links.forEach((a) =>
        a.dataset.navLink === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
      );
      dots.forEach((a) =>
        a.dataset.dot === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
      );
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
  }
}

/* ── Hero entrance ── */
function initHero() {
  if (reduce || !$('.hero')) return;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  gsap.set('[data-hero="cta"]', { opacity: 1 }); // container visible; its buttons animate in
  tl.fromTo('[data-hero="pill"]', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 })
    .fromTo(
      '.hero-title .w > span',
      { yPercent: 110, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.95, stagger: 0.08, ease: 'power4.out' },
      '-=0.3',
    )
    .fromTo('[data-hero="sub"]', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.55')
    .fromTo('[data-hero="cta"] > *', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.45')
    .fromTo('[data-hero="meta"]', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.35')
    .fromTo(
      '.hero-visual',
      { opacity: 0, y: 30, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 1.1 },
      0.4,
    );
}

/* ── Scroll reveals + staggered groups + parallax ── */
function initScroll() {
  if (reduce) return;
  $$('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } },
    );
  });
  $$('[data-stagger]').forEach((group) => {
    const items = $$('[data-item]', group);
    gsap.fromTo(
      items,
      { opacity: 0, y: 38 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.11,
        scrollTrigger: { trigger: group, start: 'top 88%', once: true },
      },
    );
  });
  $$('[data-parallax]').forEach((el) => {
    gsap.to(el, {
      yPercent: parseFloat(el.dataset.parallax) || 10,
      ease: 'none',
      scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

/* ── 3D tilt + cursor spotlight (fine pointers only) ── */
function initTilt() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!fine) return;
  $$('[data-tilt]').forEach((el) => {
    const max = parseFloat(el.dataset.tilt) || 5;
    let rx, ry;
    if (!reduce) {
      gsap.set(el, { transformPerspective: 900 });
      rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' });
    }
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
      if (rx) {
        ry((x - 0.5) * max * 2);
        rx(-(y - 0.5) * max * 2);
      }
    });
    el.addEventListener('pointerleave', () => {
      if (rx) {
        rx(0);
        ry(0);
      }
    });
  });
}

/* ── Hero background: drifting infrastructure network on canvas ── */
function initNetwork() {
  const canvas = $('#net');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const host = canvas.closest('section');
  let w = 0;
  let h = 0;
  let nodes = [];
  let raf = 0;
  let visible = true;
  const mouse = { x: -9999, y: -9999 };
  let col = { a: '255,122,61', b: '255,180,84', n: '190,185,175' };
  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    const g = (n, d) => (cs.getPropertyValue(n).trim() || d).replace(/\s+/g, '');
    col = { a: g('--c2-rgb', col.a), b: g('--c1-rgb', col.b), n: g('--node-rgb', col.n) };
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(78, Math.max(26, (w * h) / 15000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.4 + 0.8,
      hub: Math.random() < 0.16,
    }));
    draw();
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const maxD = Math.min(160, Math.max(110, w / 7));
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < maxD) {
          ctx.strokeStyle = `rgba(${col.a},${(1 - d / maxD) * 0.32})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 170) {
        ctx.strokeStyle = `rgba(${col.b},${(1 - md / 170) * 0.6})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
    for (const n of nodes) {
      ctx.fillStyle = n.hub ? `rgba(${col.b},.95)` : `rgba(${col.n},.65)`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.hub ? n.r + 1 : n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const step = () => {
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -10) n.x = w + 10;
      if (n.x > w + 10) n.x = -10;
      if (n.y < -10) n.y = h + 10;
      if (n.y > h + 10) n.y = -10;
    }
    draw();
    raf = requestAnimationFrame(step);
  };
  const start = () => {
    if (!raf && !reduce && visible && !document.hidden) raf = requestAnimationFrame(step);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  readColors();
  window.addEventListener('themechange', () => {
    readColors();
    draw();
  });
  resize();
  let t;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(resize, 150);
  });
  if (reduce) return; // single static frame

  host.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  host.addEventListener('pointerleave', () => {
    mouse.x = mouse.y = -9999;
  });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? start() : stop();
  }).observe(host);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  start();
}

/* ── Light / dark theme toggle ── */
function initTheme() {
  const btn = $('[data-theme-toggle]');
  if (!btn) return;
  const root = document.documentElement;
  const apply = (t, save) => {
    root.setAttribute('data-theme', t);
    btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f6f3ee' : '#0c0d11');
    if (save) {
      try { localStorage.setItem('theme', t); } catch {}
    }
    window.dispatchEvent(new Event('themechange'));
  };
  apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);
  btn.addEventListener('click', () => apply(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light', true));
}

/* ── Interactive architecture diagrams ── */
function initArch() {
  $$('[data-arch]').forEach((root) => {
    const nodes = $$('.arch-node', root);
    const title = $('[data-arch-title]', root);
    const text = $('[data-arch-text]', root);
    const select = (n) => {
      nodes.forEach((x) => x.setAttribute('aria-pressed', String(x === n)));
      title.textContent = n.dataset.title;
      text.innerHTML = phify(n.dataset.detail);
    };
    nodes.forEach((n) => {
      n.addEventListener('click', () => select(n));
      n.addEventListener('mouseenter', () => select(n));
    });
  });
}

/* ── Engineering approach stepper ── */
function initApproach() {
  const flow = $('[data-flow]');
  if (!flow) return;
  const steps = $$('[data-step]', flow);
  const t = $('[data-flow-title]');
  const x = $('[data-flow-text]');
  const a = $('[data-flow-applied]');
  let current = 0;
  let userDriven = false;
  let timer = 0;

  const activate = (i) => {
    current = i;
    steps.forEach((s, j) => {
      s.classList.toggle('is-active', j === i);
      s.classList.toggle('is-done', j < i);
      s.setAttribute('aria-pressed', String(j === i));
    });
    flow.style.setProperty('--p', String(i / (steps.length - 1)));
    const s = steps[i];
    t.textContent = s.dataset.title;
    x.textContent = s.dataset.text;
    a.textContent = s.dataset.applied;
  };
  steps.forEach((s, i) =>
    s.addEventListener('click', () => {
      userDriven = true;
      clearInterval(timer);
      activate(i);
    }),
  );
  activate(0);

  if (reduce) return;
  // Gentle auto-play while the section is on screen, until the visitor takes over.
  new IntersectionObserver(([e]) => {
    clearInterval(timer);
    if (e.isIntersecting && !userDriven) {
      timer = setInterval(() => activate((current + 1) % steps.length), 2600);
    }
  }, { threshold: 0.4 }).observe(flow);
  flow.addEventListener('pointerenter', () => clearInterval(timer));
  flow.addEventListener('focusin', () => clearInterval(timer));
}

/* ── Copy email ── */
function initCopy() {
  const status = $('[data-copy-status]');
  $$('[data-copy]').forEach((b) =>
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        status && (status.textContent = 'Email address copied to clipboard.');
      } catch {
        status && (status.textContent = `Copy failed — my email is ${b.dataset.copy}`);
      }
      setTimeout(() => status && (status.textContent = ''), 2800);
    }),
  );
}

/* ── Contact form (Web3Forms, free) ── */
function initForm() {
  const form = $('[data-contact-form]');
  if (!form) return;
  const status = $('[data-form-status]', form);
  const btn = $('button[type="submit"]', form);
  const label = $('span', btn);
  const show = (msg, ok) => {
    status.textContent = msg;
    status.dataset.state = ok ? 'ok' : 'err';
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const key = form.dataset.key;
    if (!key) {
      show('This form is not connected yet. Please email me directly.', false);
      return;
    }
    const d = Object.fromEntries(new FormData(form).entries());
    const name = `${d.first_name} ${d.last_name}`.trim();
    btn.disabled = true;
    label.textContent = 'Sending…';
    show('', true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: `Portfolio message: ${d.subject}`,
          from_name: name,
          name,
          email: d.email,
          message: d.message,
          botcheck: d.botcheck ? true : false,
        }),
      });
      const json = await res.json();
      if (json.success) {
        show('Thank you — your message has been sent. I’ll reply soon.', true);
        form.reset();
      } else {
        show(json.message || 'Something went wrong. Please try again or email me directly.', false);
      }
    } catch {
      show('Network error. Please try again or email me directly.', false);
    } finally {
      btn.disabled = false;
      label.textContent = 'Send message';
    }
  });
}

function init() {
  clearTimeout(window.__motionGuard);
  initNav();
  initTheme();
  initArch();
  initApproach();
  initCopy();
  initForm();
  initNetwork();
  initTilt();
  initHero();
  initScroll();
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

init();
