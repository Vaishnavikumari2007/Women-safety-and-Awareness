/* ═══════════════════════════════════════════════════════
   SafeHer — Help Centers Page JavaScript
   Leaflet map initialization & category filtering
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initMap();
  initCenterFilters();
});

let map;
let markers = [];

const typeColors = {
  'police': '#3B82F6',
  'hospital': '#EF4444',
  'women-help': '#EC4899',
  'ngo': '#10B981',
  'one-stop': '#8B5CF6'
};

const typeLabels = {
  'police': 'Police Station',
  'hospital': 'Hospital',
  'women-help': 'Women Help Centre',
  'ngo': 'NGO',
  'one-stop': 'One Stop Centre'
};

function initMap() {
  const centers = window.centersData || [];

  // Initialize map centered on New Delhi
  map = L.map('map', {
    scrollWheelZoom: true,
    zoomControl: true
  }).setView([28.5800, 77.2100], 12);

  // Dark tile layer
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  // Add markers
  centers.forEach(center => {
    addMarker(center);
  });

  // Try geolocation
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        map.setView([latitude, longitude], 13);

        // Add user location marker
        const userIcon = L.divIcon({
          html: `<div style="width:16px;height:16px;background:#7C3AED;border:3px solid white;border-radius:50%;box-shadow:0 0 10px rgba(124,58,237,0.5);"></div>`,
          iconSize: [16, 16],
          className: 'user-marker'
        });

        L.marker([latitude, longitude], { icon: userIcon })
          .addTo(map)
          .bindPopup('<h5>Your Location</h5>')
          .openPopup();
      },
      () => {
        // Geolocation denied — keep default view
      }
    );
  }
}

function addMarker(center) {
  const color = typeColors[center.type] || '#7C3AED';

  const icon = L.divIcon({
    html: `<div style="width:14px;height:14px;background:${color};border:2px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>`,
    iconSize: [14, 14],
    className: 'center-marker'
  });

  const marker = L.marker([center.lat, center.lng], { icon })
    .addTo(map)
    .bindPopup(`
      <h5>${center.name}</h5>
      <p style="margin:4px 0;"><strong>${typeLabels[center.type]}</strong></p>
      <p>${center.address}</p>
      <p><i class="fa-solid fa-phone"></i> ${center.phone}</p>
    `);

  marker.centerType = center.type;
  marker.centerId = center.id;

  marker.on('click', () => {
    const card = document.getElementById(`center-${center.id}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.style.borderColor = color;
      card.style.boxShadow = `0 0 20px ${color}40`;
      setTimeout(() => {
        card.style.borderColor = '';
        card.style.boxShadow = '';
      }, 2000);
    }
  });

  markers.push(marker);
}

function initCenterFilters() {
  const tabs = document.querySelectorAll('#center-filters .filter-tab');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');
      filterCenters(filter);
    });
  });
}

function filterCenters(type) {
  // Filter cards
  const cards = document.querySelectorAll('.center-card');
  cards.forEach(card => {
    const cardType = card.getAttribute('data-type');
    if (type === 'all' || cardType === type) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });

  // Filter map markers
  markers.forEach(marker => {
    if (type === 'all' || marker.centerType === type) {
      marker.addTo(map);
    } else {
      map.removeLayer(marker);
    }
  });
}
