// 1. Dark / Light Mode Toggle (persisted in localStorage)
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('shresh-theme');

if (savedTheme) {
  htmlEl.setAttribute('data-theme', savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  htmlEl.setAttribute('data-theme', 'dark');
}

const updateThemeToggle = () => {
  const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
  themeToggle.setAttribute('title', `Switch to ${nextTheme} mode`);
};

updateThemeToggle();

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('shresh-theme', next);
  updateThemeToggle();
});

// Dismiss the sample notice for the rest of the browsing session
const sampleNotice = document.getElementById('sampleNotice');
const dismissNotice = document.getElementById('dismissNotice');

if (sessionStorage.getItem('shresh-notice-dismissed') === 'true') {
  sampleNotice.classList.add('is-dismissed');
}

dismissNotice.addEventListener('click', () => {
  sampleNotice.classList.add('is-dismissed');
  sessionStorage.setItem('shresh-notice-dismissed', 'true');
});

// 2. Mobile Navigation Drawer
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// 3. Scroll Reveal Animations
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

// 4. Teal cursor halo for mouse and trackpad users
const cursorOrbit = document.getElementById('cursorOrbit');
const cursorMotion = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');

if (cursorMotion.matches) {
  window.addEventListener('pointermove', (event) => {
    cursorOrbit.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    cursorOrbit.classList.add('is-visible');
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    cursorOrbit.classList.remove('is-visible', 'is-interactive', 'is-pressed');
  });

  document.addEventListener('pointerover', (event) => {
    if (event.target instanceof Element && event.target.closest('a, button, input, select, [role="button"]')) {
      cursorOrbit.classList.add('is-interactive');
    }
  });

  document.addEventListener('pointerout', (event) => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Element) || !nextTarget.closest('a, button, input, select, [role="button"]')) {
      cursorOrbit.classList.remove('is-interactive');
    }
  });

  document.addEventListener('pointerdown', () => cursorOrbit.classList.add('is-pressed'));
  document.addEventListener('pointerup', () => cursorOrbit.classList.remove('is-pressed'));
}

// 5. FAQ Accordion
const accordionItems = document.querySelectorAll('.accordion-item');
accordionItems.forEach((item) => {
  const trigger = item.querySelector('.accordion-trigger');
  const panel = item.querySelector('.accordion-panel');

  trigger.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close all other items
    accordionItems.forEach((other) => {
      other.classList.remove('open');
      other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      other.querySelector('.accordion-panel').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});

// 6. Booking Form Validation & Confirmation
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');
const preferredDayInput = document.getElementById('preferredDay');

// Set minimum selectable date to today
const today = new Date().toISOString().split('T')[0];
preferredDayInput.setAttribute('min', today);

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('patientName').value.trim();
  const phone = document.getElementById('patientPhone').value.trim();
  const need = document.getElementById('treatmentNeed').value;
  const day = preferredDayInput.value;

  formMessage.className = 'form-message';

  if (name.length < 2) {
    formMessage.textContent = 'Please enter your name.';
    formMessage.classList.add('error');
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    formMessage.textContent = 'Please enter a valid 10-digit mobile number.';
    formMessage.classList.add('error');
    return;
  }

  if (!day) {
    formMessage.textContent = 'Please pick a preferred day.';
    formMessage.classList.add('error');
    return;
  }

  formMessage.textContent = `Thank you, ${name}! We received your request for "${need}" on ${day}. The clinic will call you on ${phone} to confirm the time.`;
  formMessage.classList.add('success');
  bookingForm.reset();
});

// 7. Dynamic Footer Year
document.getElementById('year').textContent = new Date().getFullYear();