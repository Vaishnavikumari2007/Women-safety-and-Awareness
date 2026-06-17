/* ═══════════════════════════════════════════════════════
   SafeHer — Safety Tips Page JavaScript
   Category tab switching with reveal re-initialization
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initTipsTabs();
});

function initTipsTabs() {
  const tabs = document.querySelectorAll('#tips-filters .filter-tab');
  const sections = document.querySelectorAll('.tips-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-target');

      // Update tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Switch content
      sections.forEach(section => {
        section.style.display = 'none';
      });

      const target = document.getElementById(`tips-${targetId}`);
      if (target) {
        target.style.display = 'block';

        // Re-trigger reveal animations
        target.querySelectorAll('.reveal:not(.visible)').forEach(el => {
          el.classList.add('visible');
        });
      }
    });
  });
}
