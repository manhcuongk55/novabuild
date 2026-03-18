/* =============================================
   NOVABUILD — APP JAVASCRIPT
   ============================================= */

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// --- Mobile nav toggle ---
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');
navToggle.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});
// Close mobile nav on link click
navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navMobile.classList.remove('open'));
});

// --- Vertical tabs ---
const vtabs = document.querySelectorAll('.vtab');
const vpanels = document.querySelectorAll('.vpanel');

vtabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    vtabs.forEach(t => t.classList.remove('active'));
    vpanels.forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    const panel = document.getElementById(`vpanel-${target}`);
    if (panel) {
      panel.classList.add('active');
      // Animate progress bars
      panel.querySelectorAll('.cp-bar-fill').forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = w; }, 50);
      });
    }
  });
});

// --- Scroll reveal ---
const reveals = document.querySelectorAll(
  '.why-card, .service-card, .work-card, .tcard, .process-step, .vpf, .logo-pill'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, (entry.target.dataset.delay || 0));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach((el, i) => {
  el.classList.add('reveal');
  el.dataset.delay = (i % 4) * 80;
  revealObserver.observe(el);
});

// --- Active nav link highlight ---
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--clr-primary)';
        }
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => sectionObserver.observe(s));

// --- Smooth number counter animation ---
function animateCounter(el, target, suffix = '') {
  const duration = 1800;
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// Trigger counters when hero stats are visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stats are shown with gradient text, keep as-is
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.hero-stats');
if (statsSection) statsObserver.observe(statsSection);

// --- Contact form handler ---
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('form-submit');
let isSubmitting = false; // Prevent double-submit

// Email regex validation
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Show field-level error
function showFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.style.borderColor = '#ef4444';
  field.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.15)';
  // Add or update error message below field
  let errEl = field.parentElement.querySelector('.field-error');
  if (!errEl) {
    errEl = document.createElement('span');
    errEl.className = 'field-error';
    errEl.style.cssText = 'color:#ef4444;font-size:12px;margin-top:4px;display:block;';
    field.parentElement.appendChild(errEl);
  }
  errEl.textContent = message;
}

// Clear all field errors
function clearFieldErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.remove());
  ['name', 'email', 'vertical', 'service', 'message'].forEach(id => {
    const field = document.getElementById(id);
    if (field) {
      field.style.borderColor = '';
      field.style.boxShadow = '';
    }
  });
}

// Clear error on field focus
['name', 'email', 'vertical', 'service', 'message'].forEach(id => {
  const field = document.getElementById(id);
  if (field) {
    field.addEventListener('focus', () => {
      field.style.borderColor = '';
      field.style.boxShadow = '';
      const errEl = field.parentElement.querySelector('.field-error');
      if (errEl) errEl.remove();
    });
  }
});

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Prevent double-submit
    if (isSubmitting) return;

    clearFieldErrors();

    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    // Collect form data
    const formData = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      vertical: document.getElementById('vertical').value,
      service: document.getElementById('service').value,
      message: document.getElementById('message').value.trim(),
    };

    // Validate all fields
    let hasErrors = false;

    if (!formData.name) {
      showFieldError('name', 'Please enter your name');
      hasErrors = true;
    }

    if (!formData.email) {
      showFieldError('email', 'Please enter your email');
      hasErrors = true;
    } else if (!isValidEmail(formData.email)) {
      showFieldError('email', 'Please enter a valid email address');
      hasErrors = true;
    }

    if (hasErrors) {
      shakeElement(contactForm);
      return;
    }

    // Start submission
    isSubmitting = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    submitBtn.style.cursor = 'not-allowed';

    // Log form data (for debugging / future backend integration)
    console.log('📬 Form submitted:', formData);

    // Simulate sending (replace with real API call later)
    // Example: fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
    setTimeout(() => {
      btnText.style.display = 'inline';
      btnLoading.style.display = 'none';
      submitBtn.disabled = false;
      submitBtn.style.opacity = '';
      submitBtn.style.cursor = '';
      isSubmitting = false;

      formSuccess.style.display = 'block';
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      contactForm.reset();
      clearFieldErrors();

      setTimeout(() => {
        formSuccess.style.display = 'none';
      }, 5000);
    }, 1500);
  });
}

function shakeElement(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.4s ease';
  setTimeout(() => { el.style.animation = ''; }, 400);
}

// Add shake keyframe dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-6px); }
    80% { transform: translateX(6px); }
  }
`;
document.head.appendChild(shakeStyle);

// --- Hover tilt on cards ---
const tiltCards = document.querySelectorAll('.service-card, .tcard, .work-card');
tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.3s ease';
  });
});

// --- Orb mouse parallax ---
const orb1 = document.querySelector('.orb-1');
const orb2 = document.querySelector('.orb-2');

document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  if (orb1) orb1.style.transform = `translate(${x * 0.8}px, ${y * 0.8}px)`;
  if (orb2) orb2.style.transform = `translate(${-x * 0.5}px, ${-y * 0.5}px)`;
}, { passive: true });

// --- Typewriter effect in hero ---
const heroTitleEl = document.querySelector('.hero-title .gradient-text');
if (heroTitleEl) {
  const words = ['AI-Native SaaS', 'PropTech SaaS', 'F&B Platforms', 'HR SaaS Tools'];
  let wi = 0;
  let ci = 0;
  let isDeleting = false;

  function typeWriter() {
    const word = words[wi];
    if (isDeleting) {
      heroTitleEl.textContent = word.substring(0, ci - 1);
      ci--;
    } else {
      heroTitleEl.textContent = word.substring(0, ci + 1);
      ci++;
    }

    let delay = isDeleting ? 60 : 100;

    if (!isDeleting && ci === word.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && ci === 0) {
      isDeleting = false;
      wi = (wi + 1) % words.length;
      delay = 400;
    }

    setTimeout(typeWriter, delay);
  }

  // Start after initial animation
  setTimeout(typeWriter, 1000);
}

console.log('%c⚡ NovaBuild — AI-Native SaaS Agency', 'color:#5b7fff;font-size:14px;font-weight:bold;');
console.log('%c🇻🇳 Vietnam-based. Global reach. Powered by Basao Trust Protocol.', 'color:#a855f7;font-size:12px;');
