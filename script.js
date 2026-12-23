/* Interactive behavior for the portfolio. No dependencies required. */
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const loader = document.querySelector('.page-loader');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = themeToggle?.querySelector('i');
  const contactForm = document.querySelector('#contact-form');
  const formStatus = document.querySelector('#form-status');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.setTimeout(() => loader?.classList.add('is-hidden'), 250);

  const theme = localStorage.getItem('harika-portfolio-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  setThemeButton(theme);
  themeToggle?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    localStorage.setItem('harika-portfolio-theme', nextTheme);
    setThemeButton(nextTheme);
  });
  function setThemeButton(value) {
    if (!themeToggle || !themeIcon) return;
    const isDark = value === 'dark';
    themeIcon.className = isDark ? 'fa-regular fa-sun' : 'fa-regular fa-moon';
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  }

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    navLinks?.classList.toggle('is-open', open);
  });
  function closeMenu() {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation menu');
    navLinks?.classList.remove('is-open');
  }
  navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => {
    if (navLinks?.classList.contains('is-open') && !navLinks.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
  });

  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealElements.forEach(element => revealObserver.observe(element));
  } else revealElements.forEach(element => element.classList.add('is-visible'));

  const navAnchors = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach(anchor => {
        const active = anchor.getAttribute('href') === `#${entry.target.id}`;
        anchor.classList.toggle('active', active);
        if (active) anchor.setAttribute('aria-current', 'location'); else anchor.removeAttribute('aria-current');
      });
    }), { rootMargin: '-28% 0px -62% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  const typedText = document.querySelector('.typed-text');
  const roles = ['AI/ML Enthusiast', 'Python Programmer', 'Web Developer', 'Problem Solver', 'Future Software Engineer'];
  if (typedText && !reduceMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;
    const type = () => {
      typedText.textContent = roles[roleIndex].slice(0, charIndex);
      let delay = deleting ? 45 : 78;
      if (deleting) {
        charIndex--;
        if (charIndex < 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; charIndex = 0; delay = 300; }
      } else {
        charIndex++;
        if (charIndex > roles[roleIndex].length) { deleting = true; charIndex = roles[roleIndex].length; delay = 1300; }
      }
      window.setTimeout(type, delay);
    };
    window.setTimeout(type, 1200);
  }

  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());

  const resumePath = 'assets/resume/resume.pdf';
  const resumeStatus = document.querySelector('.resume-status');
  document.querySelectorAll('[data-resume-action]').forEach(button => button.addEventListener('click', async () => {
    button.disabled = true;
    if (resumeStatus) resumeStatus.textContent = 'Checking for the resume PDF…';
    try {
      const response = await fetch(resumePath, { method: 'HEAD', cache: 'no-store' });
      if (!response.ok) throw new Error('PDF missing');
      if (button.dataset.resumeAction === 'view') window.open(resumePath, '_blank', 'noopener,noreferrer');
      else {
        const link = document.createElement('a');
        link.href = resumePath;
        link.download = 'G-Harika-Resume.pdf';
        document.body.append(link); link.click(); link.remove();
      }
      if (resumeStatus) resumeStatus.textContent = 'Your resume is ready.';
    } catch {
      if (resumeStatus) resumeStatus.textContent = 'Resume not added yet. Place your PDF at assets/resume/resume.pdf, then try again.';
    } finally { button.disabled = false; }
  }));

  const FORM_ENDPOINT = ''; // Add a Formspree endpoint, e.g. https://formspree.io/f/your-form-id
  const fields = ['name', 'email', 'subject', 'message'];
  const validationMessage = {
    name: 'Please enter your name (at least 2 characters).',
    email: 'Enter a valid email address.',
    subject: 'Please add a subject (at least 3 characters).',
    message: 'Please write a message (at least 10 characters).'
  };
  function validateField(field) {
    const input = contactForm?.elements.namedItem(field);
    const error = document.querySelector(`#${field}-error`);
    if (!input || !error) return true;
    const value = input.value.trim();
    let valid = value.length >= ({ name: 2, subject: 3, message: 10 }[field] || 1);
    if (field === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    input.setAttribute('aria-invalid', String(!valid));
    error.textContent = valid ? '' : validationMessage[field];
    return valid;
  }
  fields.forEach(field => {
    const input = contactForm?.elements.namedItem(field);
    input?.addEventListener('input', () => validateField(field));
    input?.addEventListener('blur', () => validateField(field));
  });
  contactForm?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!fields.map(validateField).every(Boolean)) {
      formStatus.textContent = 'Please correct the highlighted fields and try again.';
      formStatus.className = 'form-status error';
      contactForm.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    if (!FORM_ENDPOINT) {
      formStatus.textContent = 'Your message is ready, but delivery is not configured. Add a Formspree endpoint in script.js or email Harika directly.';
      formStatus.className = 'form-status error';
      return;
    }
    const submit = contactForm.querySelector('[type="submit"]');
    submit.disabled = true;
    formStatus.textContent = 'Sending your message…';
    formStatus.className = 'form-status';
    try {
      const response = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Send failed');
      contactForm.reset();
      fields.forEach(field => { contactForm.elements.namedItem(field).setAttribute('aria-invalid', 'false'); document.querySelector(`#${field}-error`).textContent = ''; });
      formStatus.textContent = 'Thanks — your message was sent successfully.';
      formStatus.className = 'form-status success';
    } catch {
      formStatus.textContent = 'Could not send your message. Please try again or email Harika directly.';
      formStatus.className = 'form-status error';
    } finally { submit.disabled = false; }
  });
});
