/**
 * MERIDIAN — main.js
 * Full JavaScript for all 12 pages
 */

/* ══════════════════════════════════════════════════════════
   1. DOM READY
══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initScrollReveal();
  initCounters();
  initBackToTop();
  initReadingProgress();
  initToast();
  initPortfolioFilter();
  initFAQ();
  initSkillBars();
  initForms();
  initTypingEffect();
  initSmoothScroll();
  initActiveNav();
  initThemeToggle();
  setCurrentYear();
  initHeroParticles();
});

/* ══════════════════════════════════════════════════════════
   2. HEADER — scroll shadow + shrink
══════════════════════════════════════════════════════════ */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ══════════════════════════════════════════════════════════
   3. MOBILE MENU
══════════════════════════════════════════════════════════ */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    }
  });
}

/* ══════════════════════════════════════════════════════════
   4. SCROLL REVEAL (IntersectionObserver)
══════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(el => io.observe(el));
}

/* ══════════════════════════════════════════════════════════
   5. ANIMATED COUNTERS
══════════════════════════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => io.observe(el));
}

function animateCounter(el) {
  const target   = parseFloat(el.dataset.target);
  const decimals = (el.dataset.target.includes('.')) ? 1 : 0;
  const duration = 1800;
  const start    = performance.now();

  function tick(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = target * eased;
    el.textContent = current.toFixed(decimals);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target.toFixed(decimals);
  }
  requestAnimationFrame(tick);
}

/* ══════════════════════════════════════════════════════════
   6. BACK TO TOP
══════════════════════════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 450);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ══════════════════════════════════════════════════════════
   7. READING PROGRESS BAR
══════════════════════════════════════════════════════════ */
function initReadingProgress() {
  const bar = document.getElementById('progressBar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total   = document.documentElement.scrollHeight - window.innerHeight;
    const percent = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = percent + '%';
  }, { passive: true });
}

/* ══════════════════════════════════════════════════════════
   8. TOAST NOTIFICATION SYSTEM
══════════════════════════════════════════════════════════ */
let toastTimer = null;
function initToast() { /* toast el already in DOM via HTML */ }

function showToast(message, type = 'default', duration = 3500) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  clearTimeout(toastTimer);

  const icons = { success: '✓', error: '✕', default: 'ℹ' };
  toast.innerHTML = `<span>${icons[type] || icons.default}</span> ${message}`;
  toast.className = 'show' + (type !== 'default' ? ` toast-${type}` : '');

  toastTimer = setTimeout(() => { toast.classList.remove('show'); }, duration);
}

/* ══════════════════════════════════════════════════════════
   9. PORTFOLIO FILTER
══════════════════════════════════════════════════════════ */
function initPortfolioFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!btns.length || !cards.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        card.style.opacity    = match ? '1' : '0.25';
        card.style.transform  = match ? '' : 'scale(0.96)';
        card.style.pointerEvents = match ? '' : 'none';
      });
    });
  });
}

/* ══════════════════════════════════════════════════════════
   10. FAQ ACCORDION
══════════════════════════════════════════════════════════ */
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;

    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      items.forEach(i => {
        i.classList.remove('open');
        const ia = i.querySelector('.faq-a');
        if (ia) ia.style.maxHeight = '0';
      });

      // Open clicked
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════
   11. ANIMATED SKILL BARS
══════════════════════════════════════════════════════════ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill[data-width]');
  if (!bars.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(b => io.observe(b));
}

/* ══════════════════════════════════════════════════════════
   12. CONTACT & NEWSLETTER FORMS
══════════════════════════════════════════════════════════ */
function initForms() {
  // ── Contact form ──────────────────────────────────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(this)) return;

      const btn = this.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

      // Simulate API call
      setTimeout(() => {
        this.hidden = true;
        const success = document.getElementById('formSuccess');
        if (success) success.hidden = false;
        showToast('Message sent! I\'ll reply within 24 hours.', 'success');
        btn.disabled = false;
        btn.innerHTML = originalHTML;
      }, 1400);
    });

    // Real-time validation feedback
    contactForm.querySelectorAll('input[required], textarea[required]').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => clearError(field));
    });
  }

  // ── Newsletter forms ──────────────────────────────────
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = this.querySelector('input[type="email"]');
      if (!input || !input.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }
      const btn = this.querySelector('button');
      btn.textContent = '✓ Subscribed!';
      btn.disabled    = true;
      input.disabled  = true;
      showToast('You\'re subscribed! Welcome aboard.', 'success');
    });
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    if (!validateField(field)) valid = false;
  });
  return valid;
}

function validateField(field) {
  const value = field.value.trim();
  let error   = '';

  if (!value) {
    error = 'This field is required.';
  } else if (field.type === 'email' && !value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    error = 'Please enter a valid email address.';
  }

  const existing = field.parentNode.querySelector('.field-error');
  if (existing) existing.remove();
  field.style.borderColor = '';

  if (error) {
    const msg = document.createElement('span');
    msg.className   = 'field-error';
    msg.textContent = error;
    msg.style.cssText = 'color:#ef4444;font-size:0.78rem;margin-top:0.3rem;display:block;';
    field.parentNode.appendChild(msg);
    field.style.borderColor = '#ef4444';
    return false;
  }
  field.style.borderColor = '#22c55e';
  return true;
}

function clearError(field) {
  const err = field.parentNode.querySelector('.field-error');
  if (err) err.remove();
  field.style.borderColor = '';
}

/* ══════════════════════════════════════════════════════════
   13. TYPING EFFECT (hero tagline)
══════════════════════════════════════════════════════════ */
function initTypingEffect() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = el.dataset.phrases
    ? JSON.parse(el.dataset.phrases)
    : ['Web Developer', 'Data Analyst', 'Bioinformatician', 'Graphic Designer'];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let isPaused    = false;

  function type() {
    if (isPaused) return;

    const current = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 60 : 110;

    if (!isDeleting && charIndex === current.length) {
      isPaused = true;
      setTimeout(() => { isPaused = false; isDeleting = true; }, 1800);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }

    setTimeout(type, delay);
  }

  // Cursor blink
  el.style.borderRight = '2px solid currentColor';
  el.style.paddingRight = '2px';
  setInterval(() => { el.style.borderRightColor = el.style.borderRightColor === 'transparent' ? 'currentColor' : 'transparent'; }, 530);

  setTimeout(type, 600);
}

/* ══════════════════════════════════════════════════════════
   14. SMOOTH SCROLL for anchor links
══════════════════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ══════════════════════════════════════════════════════════
   15. ACTIVE NAV LINK on scroll
══════════════════════════════════════════════════════════ */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks  = document.querySelectorAll('.nav-links a[href]');
  if (!sections.length || !navLinks.length) return;

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  // Mark active by page filename
  navLinks.forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Mark active by scroll position (for single-page sections)
  const scrollSpy = () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  };

  if (document.querySelectorAll('section[id]').length > 1) {
    window.addEventListener('scroll', scrollSpy, { passive: true });
  }
}

/* ══════════════════════════════════════════════════════════
   16. DARK / LIGHT THEME TOGGLE
══════════════════════════════════════════════════════════ */
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  const stored = localStorage.getItem('meridian-theme');
  if (stored === 'dark') applyDark();

  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('meridian-theme', isDark ? 'dark' : 'light');
    btn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  });

  function applyDark() {
    document.body.classList.add('dark-mode');
    btn.innerHTML = '<i class="fas fa-sun"></i>';
  }
}

/* ══════════════════════════════════════════════════════════
   17. SET CURRENT YEAR in footer
══════════════════════════════════════════════════════════ */
function setCurrentYear() {
  document.querySelectorAll('#year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

/* ══════════════════════════════════════════════════════════
   18. HERO PARTICLES (canvas — homepage only)
══════════════════════════════════════════════════════════ */
function initHeroParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.alpha = Math.random() * 0.5 + 0.15;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(249,115,22,${this.alpha})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: 80 }, () => new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(249,115,22,${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth   = 0.8;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize, { passive: true });
  init();
  loop();
}

/* ══════════════════════════════════════════════════════════
   19. IMAGE LAZY LOADING fallback
══════════════════════════════════════════════════════════ */
document.querySelectorAll('img[data-src]').forEach(img => {
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      io.disconnect();
    }
  });
  io.observe(img);
});

/* ══════════════════════════════════════════════════════════
   20. LIGHTBOX for portfolio images
══════════════════════════════════════════════════════════ */
(function initLightbox() {
  const triggers = document.querySelectorAll('[data-lightbox]');
  if (!triggers.length) return;

  // Build overlay
  const overlay = document.createElement('div');
  overlay.id    = 'lightbox';
  overlay.innerHTML = `
    <div id="lb-backdrop"></div>
    <div id="lb-content">
      <img id="lb-img" src="" alt="Project preview">
      <div id="lb-caption"></div>
      <button id="lb-close" aria-label="Close lightbox">✕</button>
      <button id="lb-prev" aria-label="Previous">&#8249;</button>
      <button id="lb-next" aria-label="Next">&#8250;</button>
    </div>`;
  overlay.style.cssText = `
    display:none;position:fixed;inset:0;z-index:10000;
    align-items:center;justify-content:center;`;
  document.body.appendChild(overlay);

  const lbImg      = overlay.querySelector('#lb-img');
  const lbCaption  = overlay.querySelector('#lb-caption');
  const lbClose    = overlay.querySelector('#lb-close');
  const lbBackdrop = overlay.querySelector('#lb-backdrop');
  const lbPrev     = overlay.querySelector('#lb-prev');
  const lbNext     = overlay.querySelector('#lb-next');

  // Style inline
  overlay.querySelector('#lb-backdrop').style.cssText =
    'position:absolute;inset:0;background:rgba(7,13,26,0.95);';
  overlay.querySelector('#lb-content').style.cssText =
    'position:relative;z-index:1;max-width:90vw;max-height:90vh;display:flex;flex-direction:column;align-items:center;gap:1rem;';
  lbImg.style.cssText =
    'max-width:100%;max-height:80vh;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.6);';
  lbCaption.style.cssText = 'color:rgba(255,255,255,0.7);font-size:0.9rem;';
  [lbClose, lbPrev, lbNext].forEach(btn => {
    btn.style.cssText =
      'position:absolute;background:rgba(249,115,22,0.9);color:#fff;border:none;border-radius:50%;width:40px;height:40px;font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.2s;';
  });
  lbClose.style.top = '-16px'; lbClose.style.right = '-16px';
  lbPrev.style.cssText += 'left:-52px;top:50%;transform:translateY(-50%);';
  lbNext.style.cssText += 'right:-52px;top:50%;transform:translateY(-50%);';

  const images = Array.from(triggers);
  let currentIdx = 0;

  function open(idx) {
    currentIdx = idx;
    const el  = images[idx];
    lbImg.src         = el.dataset.lightbox;
    lbCaption.textContent = el.dataset.caption || '';
    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  function prev() { open((currentIdx - 1 + images.length) % images.length); }
  function next() { open((currentIdx + 1) % images.length); }

  triggers.forEach((el, i) => el.addEventListener('click', e => { e.preventDefault(); open(i); }));
  lbClose.addEventListener('click', close);
  lbBackdrop.addEventListener('click', close);
  lbPrev.addEventListener('click', prev);
  lbNext.addEventListener('click', next);

  document.addEventListener('keydown', e => {
    if (overlay.style.display === 'none') return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });
})();

/* ══════════════════════════════════════════════════════════
   21. STICKY TABLE OF CONTENTS (blog/service detail pages)
══════════════════════════════════════════════════════════ */
(function initTOC() {
  const toc      = document.getElementById('toc');
  const headings = document.querySelectorAll('.prose h2[id], .prose h3[id]');
  if (!toc || !headings.length) return;

  const list = document.createElement('ul');
  list.style.cssText = 'list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.4rem;';

  headings.forEach(h => {
    const li   = document.createElement('li');
    const a    = document.createElement('a');
    a.href     = '#' + h.id;
    a.textContent = h.textContent;
    a.style.cssText = `
      display:block;padding:0.35rem 0.75rem;border-left:2px solid transparent;
      font-size:0.85rem;color:var(--muted);transition:all 0.2s;border-radius:0 6px 6px 0;`;
    if (h.tagName === 'H3') a.style.paddingLeft = '1.5rem';
    a.addEventListener('mouseenter', () => a.style.color = 'var(--primary)');
    a.addEventListener('mouseleave', () => {
      if (!a.classList.contains('toc-active')) a.style.color = 'var(--muted)';
    });
    li.appendChild(a);
    list.appendChild(li);
  });
  toc.appendChild(list);

  // Highlight on scroll
  const tocLinks = list.querySelectorAll('a');
  window.addEventListener('scroll', () => {
    let active = '';
    headings.forEach(h => {
      if (window.scrollY >= h.offsetTop - 120) active = h.id;
    });
    tocLinks.forEach(a => {
      const isActive = a.getAttribute('href') === '#' + active;
      a.classList.toggle('toc-active', isActive);
      a.style.color       = isActive ? 'var(--primary)' : 'var(--muted)';
      a.style.borderLeftColor = isActive ? 'var(--primary)' : 'transparent';
      a.style.background  = isActive ? 'rgba(249,115,22,0.06)' : '';
    });
  }, { passive: true });
})();

/* ══════════════════════════════════════════════════════════
   22. COPY TO CLIPBOARD utility
══════════════════════════════════════════════════════════ */
document.querySelectorAll('[data-copy]').forEach(el => {
  el.addEventListener('click', () => {
    navigator.clipboard.writeText(el.dataset.copy).then(() => {
      showToast('Copied to clipboard!', 'success', 2000);
    }).catch(() => showToast('Copy failed — please try manually.', 'error'));
  });
});

/* ══════════════════════════════════════════════════════════
   23. PRICING TOGGLE (monthly / annual)
══════════════════════════════════════════════════════════ */
(function initPricingToggle() {
  const toggle = document.getElementById('pricingToggle');
  if (!toggle) return;

  toggle.addEventListener('change', () => {
    const annual = toggle.checked;
    document.querySelectorAll('.pricing-card').forEach(card => {
      const monthlyEl = card.querySelector('[data-monthly]');
      const annualEl  = card.querySelector('[data-annual]');
      if (monthlyEl) monthlyEl.style.display = annual ? 'none' : '';
      if (annualEl)  annualEl.style.display  = annual ? '' : 'none';
    });
    const label = document.getElementById('pricingLabel');
    if (label) label.textContent = annual ? 'Annual (save 20%)' : 'Monthly';
  });
})();

/* ══════════════════════════════════════════════════════════
   24. SEARCH / FILTER for blog
══════════════════════════════════════════════════════════ */
(function initBlogSearch() {
  const searchInput = document.getElementById('blogSearch');
  if (!searchInput) return;

  const cards = document.querySelectorAll('.blog-card');

  searchInput.addEventListener('input', function () {
    const query = this.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach(card => {
      const text  = card.textContent.toLowerCase();
      const match = !query || text.includes(query);
      card.style.display = match ? '' : 'none';
      if (match) visible++;
    });

    const noResult = document.getElementById('blogNoResult');
    if (noResult) noResult.hidden = visible > 0;
  });
})();

/* ══════════════════════════════════════════════════════════
   25. TESTIMONIALS CAROUSEL (auto-rotate on mobile)
══════════════════════════════════════════════════════════ */
(function initTestimonialsCarousel() {
  const carousel = document.getElementById('testimonialsCarousel');
  if (!carousel) return;

  const cards  = Array.from(carousel.querySelectorAll('.t-card'));
  const dots   = document.querySelectorAll('.carousel-dot');
  let current  = 0;
  let autoTimer;

  function goTo(idx) {
    cards[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (idx + cards.length) % cards.length;
    cards[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  if (cards.length > 1) {
    cards[0].classList.add('active');
    if (dots[0]) dots[0].classList.add('active');

    autoTimer = setInterval(() => goTo(current + 1), 5000);

    document.querySelectorAll('.carousel-prev').forEach(b => b.addEventListener('click', () => { clearInterval(autoTimer); goTo(current - 1); }));
    document.querySelectorAll('.carousel-next').forEach(b => b.addEventListener('click', () => { clearInterval(autoTimer); goTo(current + 1); }));
    dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(autoTimer); goTo(i); }));
  }
})();
