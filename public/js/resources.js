/* ═══════════════════════════════════════════════════════
   SafeHer — Resources Page JavaScript
   Search and type filtering
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initResourceSearch();
  initResourceFilters();
});

function initResourceSearch() {
  const searchInput = document.getElementById('resource-search');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    filterResources();
  });
}

function initResourceFilters() {
  const tabs = document.querySelectorAll('#resource-filters .filter-tab');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      filterResources();
    });
  });
}

function filterResources() {
  const searchTerm = document.getElementById('resource-search').value.toLowerCase().trim();
  const activeFilter = document.querySelector('#resource-filters .filter-tab.active').getAttribute('data-filter');
  const cards = document.querySelectorAll('.resource-card');
  const noResults = document.getElementById('no-results');
  let visibleCount = 0;

  cards.forEach(card => {
    const title = card.getAttribute('data-title');
    const type = card.getAttribute('data-type');

    const matchesSearch = !searchTerm || title.includes(searchTerm);
    const matchesFilter = activeFilter === 'all' || type === activeFilter;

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
