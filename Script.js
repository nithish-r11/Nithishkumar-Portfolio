// ============ NAV TOGGLE (mobile) ============
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ============ SCROLL REVEAL ============
const revealTargets = document.querySelectorAll(
  '.note, .cert-badge, .pill, .tl-note, .postcard'
);

revealTargets.forEach((el, idx) => {
  el.classList.add('reveal');
  // stagger tilt slightly so reveal keeps existing rotation via CSS var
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
const copyBtn = document.getElementById('copyEmail');
const copyHint = document.getElementById('copyHint');

if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const value = copyBtn.getAttribute('data-value');
    try {
      await navigator.clipboard.writeText(value);
      copyHint.textContent = 'copied ✓';
    } catch (err) {
      copyHint.textContent = 'copy failed — email is above';
    }
    setTimeout(() => { copyHint.textContent = 'click to copy'; }, 1800);
  });
}

// ============ NAV CARD SHADOW ON SCROLL ============
const navCard = document.getElementById('navCard');
window.addEventListener('scroll', () => {
  navCard.style.transform = 'rotate(0deg)';
});

// ============ FOOTER YEAR ============
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}