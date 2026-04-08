// =====================
// HEADER SCROLL
// =====================
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// =====================
// BURGER MENU
// =====================
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});
function closeMobile() {
  burger.classList.remove('active');
  mobileMenu.classList.remove('open');
}
document.addEventListener('click', (e) => {
  if (!burger.contains(e.target) && !mobileMenu.contains(e.target)) closeMobile();
});

// =====================
// SMOOTH SCROLL
// =====================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  });
});

// =====================
// ACTIVE NAV
// =====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) current = s.id; });
  navLinks.forEach(l => {
    l.classList.remove('active');
    if (l.getAttribute('href') === '#' + current) l.classList.add('active');
  });
}, { passive: true });

// =====================
// ANIMATIONS — progressive enhancement
// Sans JS : tout visible. Avec JS : fade-up au scroll.
// =====================
const fadeEls = document.querySelectorAll('.fade-up');

// D'abord, on cache les éléments (seulement si JS fonctionne)
fadeEls.forEach(el => el.classList.add('will-animate'));

// Puis on observe pour les révéler au scroll
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05, rootMargin: '0px 0px 0px 0px' });

fadeEls.forEach(el => fadeObserver.observe(el));

// Fallback : si après 2s un élément est toujours caché, on le montre
setTimeout(() => {
  fadeEls.forEach(el => {
    if (!el.classList.contains('visible')) {
      el.classList.add('visible');
    }
  });
}, 2000);


// =====================
// FORMULAIRE
// =====================
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-primary');
  const success = document.getElementById('formSuccess');
  const orig = btn.innerHTML;

  btn.innerHTML = 'Envoi en cours...';
  btn.style.opacity = '0.7';

  setTimeout(() => {
    btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Envoyé !`;
    btn.style.background = '#22c55e';
    btn.style.opacity = '1';
    success.classList.add('show');
    e.target.reset();
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
    }, 4000);
  }, 1200);
}
