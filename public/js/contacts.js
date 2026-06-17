/* ═══════════════════════════════════════════════════════
   SafeHer — Contacts Page JavaScript
   Search filtering and category tab switching
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initContactSearch();
  initContactFilters();
});

function initContactSearch() {
  const searchInput = document.getElementById('contact-search');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    filterContacts();
  });
}

function initContactFilters() {
  const tabs = document.querySelectorAll('#contact-filters .filter-tab');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      filterContacts();
    });
  });
}

function filterContacts() {
  const searchTerm = document.getElementById('contact-search').value.toLowerCase().trim();
  const activeFilter = document.querySelector('#contact-filters .filter-tab.active').getAttribute('data-filter');
  const cards = document.querySelectorAll('.contact-card');
  const noResults = document.getElementById('no-results');
  let visibleCount = 0;

  cards.forEach(card => {
    const name = card.getAttribute('data-name');
    const category = card.getAttribute('data-category');

    const matchesSearch = !searchTerm || name.includes(searchTerm) || category.includes(searchTerm);
    const matchesFilter = activeFilter === 'all' || category === activeFilter;

    if (matchesSearch && matchesFilter) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  if (noResults) {
    noResults.style.display = visibleCount === 0 ? 'block' : 'none';
  }
}
