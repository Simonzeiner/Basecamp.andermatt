/* ============================================================
   BASECAMP ANDERMATT — Interactive JavaScript
   ============================================================ */

'use strict';

// ----------------------
// DOM REFERENCES
// ----------------------
const navbar        = document.getElementById('navbar');
const hamburger     = document.getElementById('hamburger');
const mobileMenu    = document.getElementById('mobile-menu');
const stickyCta     = document.getElementById('sticky-cta');
const backToTop     = document.getElementById('back-to-top');
const yearEl        = document.getElementById('year');
const bookingForm   = document.getElementById('booking-form');
const seasonBtns    = document.querySelectorAll('.season-btn');
const panels        = { winter: document.getElementById('panel-winter'), summer: document.getElementById('panel-summer') };
const activitiesSection = document.querySelector('.section--activities');

// ----------------------
// UTILITY: Throttle
// ----------------------
function throttle(fn, ms) {
  let lastTime = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastTime >= ms) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
}

// ----------------------
// YEAR
// ----------------------
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ----------------------
// NAVBAR SCROLL EFFECT
// ----------------------
function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', throttle(handleNavbarScroll, 50), { passive: true });
handleNavbarScroll(); // initial call

// ----------------------
// STICKY CTA
// ----------------------
function handleStickyCta() {
  if (window.scrollY > 500) {
    stickyCta?.classList.add('is-visible');
  } else {
    stickyCta?.classList.remove('is-visible');
  }
}
window.addEventListener('scroll', throttle(handleStickyCta, 100), { passive: true });

// ----------------------
// BACK TO TOP
// ----------------------
function handleBackToTop() {
  if (window.scrollY > 400) {
    backToTop?.classList.add('is-visible');
  } else {
    backToTop?.classList.remove('is-visible');
  }
}
window.addEventListener('scroll', throttle(handleBackToTop, 100), { passive: true });

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ----------------------
// HAMBURGER / MOBILE MENU
// ----------------------
hamburger?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('is-open');

  hamburger.classList.toggle('is-active');
  hamburger.setAttribute('aria-expanded', !isOpen);
  mobileMenu.classList.toggle('is-open');

  // Prevent body scroll when menu is open
  document.body.style.overflow = !isOpen ? 'hidden' : '';
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (
    mobileMenu?.classList.contains('is-open') &&
    !mobileMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  }
});

// ----------------------
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ----------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ----------------------
// SEASON TOGGLE
// ----------------------
seasonBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const season = btn.dataset.season;

    // Update active button
    seasonBtns.forEach(b => {
      b.classList.remove('season-btn--active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('season-btn--active');
    btn.setAttribute('aria-pressed', 'true');

    // Toggle panels
    if (panels.winter && panels.summer) {
      if (season === 'winter') {
        panels.winter.style.display = 'block';
        panels.summer.style.display = 'none';
        activitiesSection?.classList.remove('summer-mode');
      } else {
        panels.winter.style.display = 'none';
        panels.summer.style.display = 'block';
        activitiesSection?.classList.add('summer-mode');
      }
    }

    // Re-trigger reveal for newly shown items
    setTimeout(() => {
      document.querySelectorAll('.activities-panel:not([style*="display: none"]) .reveal').forEach(el => {
        el.classList.add('is-visible');
      });
    }, 50);
  });
});

// ----------------------
// SCROLL REVEAL (IntersectionObserver)
// ----------------------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target); // Observe once
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  }
);

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ----------------------
// ANIMATED COUNTERS
// ----------------------
function animateCounter(el, target, duration = 2000) {
  const start = 0;
  const startTime = performance.now();

  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * eased);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.stat-number[data-target]').forEach(el => {
  counterObserver.observe(el);
});

// ----------------------
// HERO IMAGE PARALLAX (subtle)
// ----------------------
const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  window.addEventListener('scroll', throttle(() => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroImg.style.transform = `scale(1) translateY(${scrolled * 0.2}px)`;
    }
  }, 16), { passive: true });
}

// ----------------------
// HERO LOADED CLASS (triggers ken-burns effect)
// ----------------------
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// ----------------------
// BOOKING FORM — Date Validation
// ----------------------
if (bookingForm) {
  const checkin  = document.getElementById('checkin');
  const checkout = document.getElementById('checkout');

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  if (checkin) {
    checkin.min = today;
    checkin.addEventListener('change', () => {
      if (checkout && checkin.value) {
        // Minimum checkout is checkin + 2 days
        const minCheckout = new Date(checkin.value);
        minCheckout.setDate(minCheckout.getDate() + 2);
        checkout.min = minCheckout.toISOString().split('T')[0];
        if (checkout.value && checkout.value <= checkin.value) {
          checkout.value = '';
        }
      }
    });
  }

  // Form submit — open mailto with pre-filled data
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name     = document.getElementById('name')?.value || '';
    const email    = document.getElementById('email')?.value || '';
    const chkIn    = document.getElementById('checkin')?.value || '';
    const chkOut   = document.getElementById('checkout')?.value || '';
    const guests   = document.getElementById('guests')?.value || '';
    const roomType = document.getElementById('room-type')?.value || '';
    const message  = document.getElementById('message')?.value || '';

    const subject = encodeURIComponent(`Booking Inquiry — ${chkIn} to ${chkOut}`);
    const body = encodeURIComponent(
      `Booking Inquiry from basecamp-andermatt.com\n` +
      `─────────────────────────────\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Check-in: ${chkIn}\n` +
      `Check-out: ${chkOut}\n` +
      `Guests: ${guests}\n` +
      `Room type: ${roomType}\n` +
      `─────────────────────────────\n` +
      `Message:\n${message}\n`
    );

    window.location.href = `mailto:info@basecamp-andermatt.com?subject=${subject}&body=${body}`;
  });
}

// ----------------------
// ACTIVE NAV LINK (based on scroll position)
// ----------------------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('nav-link--active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  {
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0
  }
);

sections.forEach(section => sectionObserver.observe(section));

// ----------------------
// LAZY IMAGE FALLBACK
// ----------------------
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  img.addEventListener('error', function () {
    // Replace broken images with a graceful placeholder
    this.style.background = 'linear-gradient(135deg, #162236, #1A2E44)';
    this.style.minHeight = '200px';
    this.removeAttribute('src');
  });
});

// ----------------------
// CSS: Active nav link style (injected)
// ----------------------
const style = document.createElement('style');
style.textContent = `
  .nav-link--active {
    color: var(--color-amber) !important;
    background: rgba(232,160,64,0.1) !important;
  }
`;
document.head.appendChild(style);
