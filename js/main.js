/**
 * Katlego Tebele — Portfolio
 * main.js  |  All interactive features
 */

'use strict';

emailjs.init({
    publicKey: "OM32DnE3v1-Wt_0_W",
});

/* ================================================
   LOADING SCREEN
   ================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    // Start hero animations after load
    animateHeroEntrance();
  }, 900);
});

function animateHeroEntrance() {
  document.querySelectorAll('.hero-text > *').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.15}s`;
  });
}

/* ================================================
   STICKY NAV + ACTIVE LINK HIGHLIGHTING
   ================================================ */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateNav() {
  // Add scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // Show / hide scroll-to-top button
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) scrollBtn.classList.toggle('visible', window.scrollY > 400);

  // Active nav link — find section closest to top of viewport
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ================================================
   HAMBURGER MENU
   ================================================ */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// Close menu when a link is clicked
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

/* ================================================
   SCROLL-TO-TOP BUTTON
   ================================================ */
document.getElementById('scrollTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ================================================
   TYPING ANIMATION
   ================================================ */
const typedEl = document.getElementById('typedText');
const phrases = [
  'Final-Year IT Student',
  'Network Engineering Enthusiast',
  'Cybersecurity Passionate',
  'IT Professional in Development',
  'Java Developer',
  'Web Developer',
  'Azure Cloud Explorer',
  'Problem Solver',
];
let phraseIdx = 0, charIdx = 0, isDeleting = false;

function typeLoop() {
  if (!typedEl) return;
  const current = phrases[phraseIdx];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typedEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
  }

  let delay = isDeleting ? 55 : 90;
  if (!isDeleting && charIdx === current.length) {
    delay = 2000; isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    delay = 400;
  }
  setTimeout(typeLoop, delay);
}
setTimeout(typeLoop, 1200);

/* ================================================
   INTERSECTION OBSERVER — FADE-IN ANIMATIONS
   ================================================ */
const fadeTargets = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

fadeTargets.forEach(el => fadeObserver.observe(el));

/* ================================================
   ANIMATED COUNTERS
   ================================================ */
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out quad
    const eased = 1 - (1 - progress) * (1 - progress);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

const counterEls = document.querySelectorAll('.stat-num[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.dataset.target, 10);
      animateCounter(entry.target, target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counterEls.forEach(el => counterObserver.observe(el));

/* ================================================
   SKILL BAR ANIMATION
   ================================================ */
const skillFills = document.querySelectorAll('.skill-fill[data-width]');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      // Delay slightly so the panel is visible
      setTimeout(() => {
        el.style.width = el.dataset.width + '%';
      }, 200);
      skillObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(el => skillObserver.observe(el));

/* ================================================
   SKILLS TABS
   ================================================ */
const tabButtons = document.querySelectorAll('.skill-tab');
const tabPanels  = document.querySelectorAll('.skill-panel');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabButtons.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    tabPanels.forEach(p => {
      p.classList.remove('active');
      p.hidden = true;
    });

    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const panel = document.getElementById(`tab-${target}`);
    if (panel) {
      panel.classList.add('active');
      panel.hidden = false;
      // Re-trigger skill bar animation for newly visible panel
      panel.querySelectorAll('.skill-fill[data-width]').forEach(el => {
        el.style.width = '0';
        setTimeout(() => { el.style.width = el.dataset.width + '%'; }, 100);
      });
      // Re-trigger fade-in for newly visible panel
      panel.querySelectorAll('.fade-in').forEach(el => {
        el.classList.remove('visible');
        setTimeout(() => el.classList.add('visible'), 50);
      });
    }
  });
});

/* ================================================
   CONTACT FORM — CLIENT-SIDE VALIDATION
   ================================================ */
const contactForm = document.getElementById('contactForm');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
  const group = input.closest('.form-group');
  const errEl = group?.querySelector('.form-error');
  if (errEl) errEl.textContent = message;
  input.style.borderColor = '#EF4444';
}

function clearError(input) {
  const group = input.closest('.form-group');
  const errEl = group?.querySelector('.form-error');
  if (errEl) errEl.textContent = '';
  input.style.borderColor = '';
}

contactForm?.querySelectorAll('input, textarea').forEach(field => {
  field.addEventListener('input', () => clearError(field));
});

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  const name    = document.getElementById('name');
  const email   = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');

  if (!name.value.trim()) {
    showError(name, 'Please enter your full name.'); valid = false;
  }
  if (!email.value.trim()) {
    showError(email, 'Please enter your email address.'); valid = false;
  } else if (!validateEmail(email.value.trim())) {
    showError(email, 'Please enter a valid email address.'); valid = false;
  }
  if (!subject.value.trim()) {
    showError(subject, 'Please enter a subject.'); valid = false;
  }
  if (!message.value.trim()) {
    showError(message, 'Please enter your message.'); valid = false;
  }

  if (valid) {
   const btn = contactForm.querySelector('button[type="submit"]');
const successEl = document.getElementById('formSuccess');

btn.disabled = true;
btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

emailjs.sendForm(
    "service_clzjj3d",
    "template_fd3llbb",
    contactForm
)
.then(() => {
    contactForm.reset();

    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';

    if (successEl) successEl.hidden = false;

    setTimeout(() => {
        if (successEl) successEl.hidden = true;
    }, 5000);
})
.catch((error) => {
    console.error(error);

    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';

    alert("Failed to send message. Please try again.");
});
  }
});

/* ================================================
   NETWORK CANVAS — CYBERSECURITY BACKGROUND
   ================================================ */
(function initNetworkCanvas() {
  const canvas = document.getElementById('networkCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, nodes = [], animFrame;
  const NODE_COUNT = 60;
  const MAX_DIST   = 140;
  const NODE_COLOR = 'rgba(79,195,247,';
  const LINE_COLOR = 'rgba(79,195,247,';

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function createNodes() {
    nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x:  Math.random() * W,
        y:  Math.random() * H,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r:  Math.random() * 2 + 1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Update positions
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx   = nodes[i].x - nodes[j].x;
        const dy   = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.4;
          ctx.beginPath();
          ctx.strokeStyle = LINE_COLOR + alpha + ')';
          ctx.lineWidth   = 0.8;
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = NODE_COLOR + '0.7)';
      ctx.fill();
    });

    animFrame = requestAnimationFrame(draw);
  }

  const ro = new ResizeObserver(() => {
    resize(); createNodes();
  });
  ro.observe(canvas.parentElement);

  resize();
  createNodes();
  draw();
})();

/* ================================================
   SMOOTH SCROLL FOR ALL ANCHOR LINKS
   ================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY
                     - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'), 10);
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

/* ================================================
   FEATURED PROJECT — DETAILS TOGGLE
   ================================================ */
const detailsToggle = document.getElementById('detailsToggle');
const detailsPanel  = document.getElementById('featuredDetails');

detailsToggle?.addEventListener('click', () => {
  const expanded = detailsPanel.hasAttribute('hidden');
  if (expanded) {
    detailsPanel.removeAttribute('hidden');
  } else {
    detailsPanel.setAttribute('hidden', '');
  }
  detailsToggle.setAttribute('aria-expanded', String(expanded));
  const label = detailsToggle.querySelector('.toggle-label');
  if (label) label.textContent = expanded ? 'Hide Project Details' : 'View Project Details';
  const icon  = detailsToggle.querySelector('i');
  if (icon) icon.className = expanded ? 'fas fa-chevron-up' : 'fas fa-list-ul';
});

/* ================================================
   FEATURED PROJECT — IMAGE LIGHTBOX
   ================================================ */
const lightbox      = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
const topologyImage = document.getElementById('topologyImage');

function openLightbox() {
  if (!lightbox) return;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

topologyImage?.addEventListener('click', openLightbox);

lightboxClose?.addEventListener('click', e => {
  e.stopPropagation();
  closeLightbox();
});

lightbox?.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
});
