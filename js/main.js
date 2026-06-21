// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
reveals.forEach(r => revealObserver.observe(r));

// Nav active state
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting) {
      const id = e.target.id;
      navLinks.forEach(l => {
        l.style.color = l.getAttribute('href') === '#'+id ? 'var(--orange)' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
sections.forEach(s => sectionObserver.observe(s));

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    const isActive = navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active', isActive);
    navToggle.setAttribute('aria-expanded', isActive);
    mobileMenu.setAttribute('aria-hidden', !isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });
}

// Cursor glow on hero
const heroBg = document.querySelector('.hero-bg');
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth) * 100;
  const y = (e.clientY / window.innerHeight) * 100;
  if(heroBg) {
    heroBg.style.background = `radial-gradient(ellipse 50% 50% at ${x}% ${y}%, rgba(255,94,26,0.09) 0%, transparent 70%)`;
  }
});

// Flip card interaction (mobile tap & desktop stickiness)
const flipCard = document.querySelector('.flip-card-container');
if (flipCard) {
  flipCard.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    flipCard.classList.toggle('flipped');
  });
}

// Lightbox
(function() {
  const overlay = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lightbox-img');
  const lbClose = document.getElementById('lightbox-close');
  if (!overlay || !lbImg) return;

  function openLightbox(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || '';
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.mac-frame').forEach(frame => {
    const img = frame.querySelector('.mac-frame-body img');
    if (img) {
      frame.addEventListener('click', () => openLightbox(img.src, img.alt));
    }
  });

  document.querySelectorAll('.event-mockup-card').forEach(card => {
    const img = card.querySelector('img');
    if (img) {
      card.addEventListener('click', () => openLightbox(img.src, img.alt));
    }
  });

  lbClose.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
})();
