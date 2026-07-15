// ============ NAV TOGGLE (mobile) ============
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ============ SCROLL REVEAL ============
const revealTargets = document.querySelectorAll(
  '.note, .cert-card, .skill-pill, .tl-note, .postcard'
);

revealTargets.forEach((el, idx) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(idx % 6) * 60}ms`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

// ============ COPY EMAIL ============
const copyBtn  = document.getElementById('copyEmail');
const copyHint = document.getElementById('copyHint');

if (copyBtn && copyHint) {
  copyBtn.addEventListener('click', async () => {
    const value = copyBtn.getAttribute('data-value');
    try {
      await navigator.clipboard.writeText(value);
      copyHint.textContent = 'copied ✓';
    } catch {
      copyHint.textContent = 'copy failed — email is above';
    }
    setTimeout(() => { copyHint.textContent = 'click to copy'; }, 1800);
  });
}

// ============ NAV SHADOW ON SCROLL ============
const navCard = document.getElementById('navCard');

if (navCard) {
  window.addEventListener('scroll', () => {
    navCard.style.boxShadow = window.scrollY > 20
      ? '0 12px 30px rgba(36,31,26,0.35)'
      : '';
  }, { passive: true });
}

// ============ FOOTER YEAR ============
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}