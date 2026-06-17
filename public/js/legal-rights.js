/* ═══════════════════════════════════════════════════════
   SafeHer — Legal Rights Page JavaScript
   Category navigation & FAQ accordion
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initLegalNav();
  initAccordions();
});

function initLegalNav() {
  const navItems = document.querySelectorAll('.legal-nav-item');
  const sections = document.querySelectorAll('.legal-section');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');

      // Update nav
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      // Switch content
      sections.forEach(section => {
        section.style.display = 'none';
      });

      const target = document.getElementById(`section-${targetId}`);
      if (target) {
        target.style.display = 'block';
        // Re-trigger animation
        target.style.animation = 'none';
        target.offsetHeight; // Trigger reflow
        target.style.animation = '';

        // Re-initialize reveal for new content
        target.querySelectorAll('.reveal:not(.visible)').forEach(el => {
          el.classList.add('visible');
        });
      }

      // Scroll to content on mobile
      if (window.innerWidth <= 1024) {
        const content = document.getElementById('legal-content');
        if (content) {
          content.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

function initAccordions() {
  document.addEventListener('click', (e) => {
    const header = e.target.closest('.accordion-header');
    if (!header) return;

    const item = header.parentElement;
    const isActive = item.classList.contains('active');

    // Close all in same accordion
    const accordion = item.parentElement;
    accordion.querySelectorAll('.accordion-item').forEach(ai => {
      ai.classList.remove('active');
    });

    // Toggle current
    if (!isActive) {
      item.classList.add('active');
    }
  });
}
