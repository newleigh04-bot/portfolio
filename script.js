/* =============================================
   PORTFOLIO JAVASCRIPT — Scroll Animations
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Intersection Observer for reveal animations ---- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  // Watch skill items, timeline items, about cards, school card
  document.querySelectorAll(
    '.skill-item, .timeline-item, .about-card, .school-card'
  ).forEach((el) => observer.observe(el));

  /* ---- Stagger delays for skill items ---- */
  document.querySelectorAll('.skills-block').forEach((block) => {
    block.querySelectorAll('.skill-item').forEach((item, i) => {
      item.style.transitionDelay = `${i * 80}ms`;
    });
  });

  /* ---- Stagger delays for about cards ---- */
  document.querySelectorAll('.about-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 100}ms`;
    card.style.opacity = '0';
    card.style.transform = 'translateY(16px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s ease';
    observer.observe(card);
  });

  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.style.color = '';
          });
          const activeLink = document.querySelector(
            `.nav-links a[href="#${entry.target.id}"]`
          );
          if (activeLink) {
            activeLink.style.color = '#c8f542';
          }
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  /* ---- Scroll-to-top on logo click ---- */
  document.querySelector('.nav-logo').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- Fade out scroll hint on scroll ---- */
  const scrollHint = document.getElementById('scroll-hint');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      scrollHint.style.opacity = '0';
      scrollHint.style.pointerEvents = 'none';
    } else {
      scrollHint.style.opacity = '1';
    }
  }, { passive: true });

  /* ---- About cards: override observer for stagger style ---- */
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.about-card').forEach((card) => {
    cardObserver.observe(card);
  });

});
