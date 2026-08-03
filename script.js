/* ═══════════════════════════════════════════
   DURGADEVI M — PORTFOLIO  |  script.js
═══════════════════════════════════════════ */

/* ── 1. NAVBAR: scroll effect + active link + hamburger ── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const allLinks  = navLinks.querySelectorAll('a');

  /* Scroll shadow */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    highlightActiveLink();
  }, { passive: true });

  /* Active link on scroll */
  function highlightActiveLink() {
    const scrollPos = window.scrollY + 120;
    document.querySelectorAll('section[id]').forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        allLinks.forEach(a => a.classList.remove('active'));
        const match = navLinks.querySelector(`a[href="#${sec.id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }

  /* Hamburger toggle */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  /* Close mobile nav on link click */
  allLinks.forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* Smooth scroll for all anchor links */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ── 2. SCROLL REVEAL: reveal elements when they enter viewport ── */
(function initReveal() {
  const SELECTORS = [
    '.reveal',
    '.skill-card',
    '.project-card',
    '.timeline-item',
    '.cert-card',
    '.ach-card',
    '.edu-card',
    '.interest-pill',
  ];

  const elements = document.querySelectorAll(SELECTORS.join(', '));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, _) => {
        if (entry.isIntersecting) {
          /* Stagger siblings inside the same grid/row */
          const parent   = entry.target.parentElement;
          const siblings = [...parent.querySelectorAll(SELECTORS.join(', '))];
          const idx      = siblings.indexOf(entry.target);
          const delay    = Math.min(idx * 80, 400); // cap at 400ms

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ── 3. SKILL CARD: animated progress on hover (optional visual flair) ── */
(function initSkillHover() {
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.25s cubic-bezier(.34,1.56,.64,1), box-shadow 0.25s, border-color 0.25s';
    });
  });
})();


/* ── 4. PROJECT CARDS: tilt effect on mouse move ── */
(function initTilt() {
  const cards = document.querySelectorAll('.project-card, .float-badge');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = (-dy * 6).toFixed(2);
      const tiltY  = ( dx * 6).toFixed(2);

      card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 0.4s ease, box-shadow 0.3s, border-color 0.3s';
    });
  });
})();


/* ── 5. FLOATING STAT BADGES: counter animation ── */
(function initCounters() {
  const badges = document.querySelectorAll('.float-badge');

  const numericMap = {
    '8.53'  : { end: 8.53,  decimals: 2 },
    '2nd Prize' : null,
    '6 Earned'  : { end: 6,    decimals: 0, suffix: ' Earned' },
    '160 Days'  : { end: 160,  decimals: 0, suffix: ' Days' },
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const valueEl = entry.target.querySelector('.float-value');
      const raw     = valueEl.textContent.trim();
      const config  = numericMap[raw];
      if (!config) return;

      const { end, decimals, suffix = '' } = config;
      const duration = 1200;
      const startTime = performance.now();

      function tick(now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
        const current  = eased * end;

        valueEl.textContent = current.toFixed(decimals) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });

  badges.forEach(b => observer.observe(b));
})();


/* ── 6. NAV LOGO: click scrolls to top ── */
document.querySelector('.nav-logo').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ── 7. CONTACT CHIPS: copy email on click ── */
(function initCopyEmail() {
  const emailChip = document.querySelector('.contact-chip[href^="mailto"]');
  if (!emailChip) return;

  emailChip.addEventListener('click', e => {
    e.preventDefault();
    const email = 'ddevi549933@gmail.com';

    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(showCopied);
    } else {
      /* Fallback */
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showCopied();
    }

    function showCopied() {
      const original = emailChip.textContent;
      emailChip.textContent = '✓ Copied!';
      emailChip.style.background = 'rgba(108,63,247,0.15)';
      emailChip.style.borderColor = 'var(--accent)';
      setTimeout(() => {
        emailChip.innerHTML = `
          <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M4 4h16v12H4z"/><path d="M4 4l8 8 8-8"/>
          </svg>
          ddevi549933@gmail.com`;
        emailChip.style.background = '';
        emailChip.style.borderColor = '';
      }, 2000);
    }
  });
})();


/* ── 8. SECTION PROGRESS INDICATOR (thin top bar) ── */
(function initProgressBar() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 3px; width: 0%;
    background: linear-gradient(90deg, #6c3ff7, #d63384);
    z-index: 9999; transition: width 0.1s linear;
    pointer-events: none;
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const docH    = document.documentElement.scrollHeight - window.innerHeight;
    const pct     = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();


/* ── 9. BACK-TO-TOP BUTTON ── */
(function initBackToTop() {
  const btn = document.createElement('button');
  btn.innerHTML = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M18 15l-6-6-6 6"/></svg>`;
  btn.title = 'Back to top';
  btn.style.cssText = `
    position: fixed; bottom: 2rem; right: 2rem;
    width: 44px; height: 44px;
    background: linear-gradient(135deg, #6c3ff7, #d63384);
    color: #fff; border: none; border-radius: 50%;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 18px rgba(108,63,247,0.35);
    opacity: 0; transform: translateY(12px);
    transition: opacity 0.3s, transform 0.3s;
    z-index: 500;
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    btn.style.opacity   = show ? '1' : '0';
    btn.style.transform = show ? 'translateY(0)' : 'translateY(12px)';
    btn.style.pointerEvents = show ? 'auto' : 'none';
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
