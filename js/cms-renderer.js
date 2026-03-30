/**
 * CMS Renderer
 * Fetches content from JSON and renders all page sections
 */

let CMS_DATA = null;

/**
 * Initialize CMS - fetch data and render
 */
async function initCMS() {
  try {
    const response = await fetch('data/content.json');
    CMS_DATA = await response.json();
    
    renderNavigation();
    renderHero();
    renderMarquee();
    renderIntro();
    renderFeatures();
    renderGallery();
    renderExperience();
    renderLocation();
    renderBooking();
    renderFooter();
    
    // Dispatch event for other scripts
    window.dispatchEvent(new CustomEvent('cms-ready', { detail: CMS_DATA }));
  } catch (error) {
    console.error('Failed to load CMS data:', error);
  }
}

/**
 * Render Navigation
 */
function renderNavigation() {
  const { navigation } = CMS_DATA;
  
  document.getElementById('navLogo').textContent = navigation.logo;
  
  const navLinks = document.getElementById('navLinks');
  navLinks.innerHTML = navigation.links
    .map(link => `<li><a href="${link.href}">${link.label}</a></li>`)
    .join('');
}

/**
 * Render Hero Section
 */
function renderHero() {
  const { hero } = CMS_DATA;
  
  document.getElementById('heroBadge').textContent = hero.badge;
  
  // Build title with lines
  const titleEl = document.getElementById('heroTitle');
  titleEl.innerHTML = `
    <span class="line"><span class="word">${hero.title.line1}</span></span>
    <span class="line"><span class="word hero-italic">${hero.title.line2Italic ? hero.title.line2 : hero.title.line2}</span>&nbsp;<span class="word">${hero.title.line3.split(' ')[0]}</span></span>
    <span class="line"><span class="word">${hero.title.line3.split(' ').slice(1).join(' ')}</span></span>
  `;
  
  // Fix for multi-word line2
  if (hero.title.line2.includes(' ')) {
    const words = hero.title.line2.split(' ');
    titleEl.innerHTML = `
      <span class="line"><span class="word">${hero.title.line1}</span></span>
      <span class="line"><span class="word hero-italic">${words[0]}</span>&nbsp;<span class="word">${words.slice(1).join(' ')}</span></span>
      <span class="line"><span class="word">${hero.title.line3}</span></span>
    `;
  }
  
  document.getElementById('heroSubtitle').textContent = hero.subtitle;
  
  const ctaEl = document.getElementById('heroCta');
  ctaEl.textContent = hero.ctaText;
  
  document.getElementById('heroScrollText').textContent = hero.scrollText;
}

/**
 * Render Marquee
 */
function renderMarquee() {
  const { marquee } = CMS_DATA;
  const track = document.getElementById('marqueeTrack');
  
  // Duplicate items for seamless loop
  const items = [...marquee.items, ...marquee.items];
  track.innerHTML = items
    .map(item => `<div class="marquee-item">${item}</div>`)
    .join('');
}

/**
 * Render Intro Section
 */
function renderIntro() {
  const { intro } = CMS_DATA;
  
  document.getElementById('introLabel').textContent = intro.label;
  
  // Title with italic emphasis
  const titleEl = document.getElementById('introTitle');
  const titleParts = intro.title.split(intro.titleItalic);
  if (titleParts.length > 1) {
    titleEl.innerHTML = `${titleParts[0]}<em>${intro.titleItalic}</em>${titleParts.slice(1).join('')}`;
  } else {
    titleEl.textContent = intro.title;
  }
  
  // Body paragraphs
  const bodyEl = document.getElementById('introBody');
  bodyEl.innerHTML = intro.body
    .map(text => `<p class="intro-body">${text}</p>`)
    .join('');
  
  // Stats
  const statsEl = document.getElementById('introStats');
  statsEl.innerHTML = intro.stats
    .map(stat => `
      <div class="stat-item">
        <div class="stat-num" data-count="${stat.number}">0</div>
        <div class="stat-label">${stat.label}</div>
      </div>
    `)
    .join('');
  
  // Image
  document.getElementById('introImg').src = intro.image;
}

/**
 * Render Features Section
 */
function renderFeatures() {
  const { features } = CMS_DATA;
  
  document.getElementById('featuresLabel').textContent = features.label;
  
  // Title
  const titleEl = document.getElementById('featuresTitle');
  const titleParts = features.title.split(features.titleItalic);
  if (titleParts.length > 1) {
    titleEl.innerHTML = `${titleParts[0]}<em>${features.titleItalic}</em>${titleParts.slice(1).join('')}`;
  } else {
    titleEl.textContent = features.title;
  }
  
  // CTA
  const ctaEl = document.getElementById('featuresCta');
  ctaEl.textContent = features.ctaText;
  
  // Feature cards
  const gridEl = document.getElementById('featuresGrid');
  gridEl.innerHTML = features.items
    .map((feat, index) => `
      <div class="feat-card">
        <div class="feat-num">${feat.number}</div>
        ${getFeatureIcon(feat.icon)}
        <div class="feat-title">${feat.title}</div>
        <div class="feat-body">${feat.description}</div>
      </div>
    `)
    .join('');
}

/**
 * Get SVG icon by name
 */
function getFeatureIcon(name) {
  const icons = {
    tent: `
      <svg class="feat-icon" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="18" width="32" height="14" rx="1" stroke="#c9a84c" stroke-width="1"/>
        <path d="M2 22 L18 10 L34 22" stroke="#c9a84c" stroke-width="1"/>
        <rect x="13" y="24" width="10" height="8" stroke="#c9a84c" stroke-width="1"/>
      </svg>
    `,
    sun: `
      <svg class="feat-icon" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="8" stroke="#c9a84c" stroke-width="1"/>
        <path d="M18 4 L18 2 M18 34 L18 32 M4 18 L2 18 M34 18 L32 18" stroke="#c9a84c" stroke-width="1" stroke-linecap="round"/>
        <path d="M9 9 L7 7 M27 27 L29 29 M27 9 L29 7 M9 27 L7 29" stroke="#c9a84c" stroke-width="1" stroke-linecap="round"/>
      </svg>
    `,
    water: `
      <svg class="feat-icon" viewBox="0 0 36 36" fill="none">
        <path d="M8 28 C8 20 12 14 18 10 C24 14 28 20 28 28" stroke="#c9a84c" stroke-width="1"/>
        <path d="M14 28 C14 23 16 19 18 16 C20 19 22 23 22 28" stroke="#c9a84c" stroke-width="1"/>
        <line x1="5" y1="28" x2="31" y2="28" stroke="#c9a84c" stroke-width="1"/>
      </svg>
    `,
    mountain: `
      <svg class="feat-icon" viewBox="0 0 36 36" fill="none">
        <path d="M6 30 L12 18 L18 24 L24 12 L30 20" stroke="#c9a84c" stroke-width="1" stroke-linejoin="round"/>
        <circle cx="30" cy="20" r="2" fill="#c9a84c"/>
      </svg>
    `
  };
  
  return icons[name] || icons.tent;
}

/**
 * Render Gallery Section
 */
function renderGallery() {
  const { gallery } = CMS_DATA;
  
  document.getElementById('galleryLabel').textContent = gallery.label;
  
  // Title
  const titleEl = document.getElementById('galleryTitle');
  const titleParts = gallery.title.split(gallery.titleItalic);
  if (titleParts.length > 1) {
    titleEl.innerHTML = `${titleParts[0]}<em>${gallery.titleItalic}</em>${titleParts.slice(1).join('')}`;
  } else {
    titleEl.textContent = gallery.title;
  }
  
  // Gallery items
  const trackEl = document.getElementById('galleryTrack');
  trackEl.innerHTML = gallery.items
    .map(item => `
      <div class="gallery-item">
        <img src="${item.image}" alt="${item.label}" />
        <div class="gallery-item-label">${item.label}</div>
      </div>
    `)
    .join('');
}

/**
 * Render Experience Section
 */
function renderExperience() {
  const { experience } = CMS_DATA;
  
  document.getElementById('experienceLabel').textContent = experience.label;
  
  // Title
  const titleEl = document.getElementById('experienceTitle');
  const titleParts = experience.title.split(experience.titleItalic);
  if (titleParts.length > 1) {
    titleEl.innerHTML = `${titleParts[0]}<em>${experience.titleItalic}</em>${titleParts.slice(1).join('')}`;
  } else {
    titleEl.textContent = experience.title;
  }
  
  document.getElementById('experienceBody').textContent = experience.description;
  
  // Activities as interactive cards
  const activitiesEl = document.getElementById('experienceActivities');
  activitiesEl.innerHTML = experience.activities
    .map((act, index) => `
      <div class="exp-act-card" data-index="${index}">
        <div class="exp-act-card-image">
          <img src="${act.image}" alt="${act.name}" />
          <div class="exp-act-card-overlay">
            <div class="exp-act-num">${act.number}</div>
            <div class="exp-act-name">${act.name}</div>
            <div class="exp-act-arrow"></div>
          </div>
        </div>
        <div class="exp-act-card-content">
          <p class="exp-act-card-description">${act.description}</p>
          <ul class="exp-act-card-features">
            ${act.features.map(feat => `<li>${feat}</li>`).join('')}
          </ul>
        </div>
      </div>
    `)
    .join('');
  
  // Add click handlers for active state
  setTimeout(() => {
    const cards = document.querySelectorAll('.exp-act-card');
    cards.forEach((card, idx) => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      });
    });
    // Activate first card by default
    if (cards.length > 0) cards[0].classList.add('active');
  }, 100);
}

/**
 * Render Location Section
 */
function renderLocation() {
  const { location } = CMS_DATA;
  
  document.getElementById('locationLabel').textContent = location.label;
  
  // Title
  const titleEl = document.getElementById('locationTitle');
  const titleParts = location.title.split(location.titleItalic);
  if (titleParts.length > 1) {
    titleEl.innerHTML = `${titleParts[0]}<em>${location.titleItalic}</em>${titleParts.slice(1).join('')}`;
  } else {
    titleEl.textContent = location.title;
  }
  
  document.getElementById('locationBody').textContent = location.description;
  
  // Location info
  const infoEl = document.getElementById('locationInfo');
  infoEl.innerHTML = `
    <div class="loc-info-item">
      <div class="loc-info-dot"></div>
      <div class="loc-info-text">
        <strong>Alamat</strong>
        ${location.address}
      </div>
    </div>
    <div class="loc-info-item">
      <div class="loc-info-dot"></div>
      <div class="loc-info-text">
        <strong>Reservasi & Booking</strong>
        ${location.phone}
      </div>
    </div>
    <div class="loc-info-item">
      <div class="loc-info-dot"></div>
      <div class="loc-info-text">
        <strong>Instagram</strong>
        ${location.instagram}
      </div>
    </div>
  `;
}

/**
 * Render Booking CTA
 */
function renderBooking() {
  const { booking } = CMS_DATA;
  
  document.getElementById('bookingLabel').textContent = booking.label;
  
  // Title
  const titleEl = document.getElementById('bookingTitle');
  const titleParts = booking.title.split(booking.titleItalic);
  if (titleParts.length > 1) {
    titleEl.innerHTML = `${titleParts[0]}<em>${booking.titleItalic}</em>${titleParts.slice(1).join('')}`;
  } else {
    titleEl.textContent = booking.title;
  }
  
  // WhatsApp link
  const btnEl = document.getElementById('bookingBtn');
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${booking.whatsappNumber}&text=${encodeURIComponent(booking.whatsappMessage)}`;
  btnEl.href = whatsappUrl;
  
  document.getElementById('bookingBtnText').textContent = booking.buttonText;
}

/**
 * Render Footer
 */
function renderFooter() {
  const { footer } = CMS_DATA;
  
  const footerTop = document.getElementById('footerTop');
  footerTop.innerHTML = `
    <div>
      <div class="footer-brand-name">${footer.brandName}</div>
      <p class="footer-brand-desc">${footer.brandDescription}</p>
    </div>
    <div class="footer-col">
      <div class="footer-col-title">${footer.navigation.title}</div>
      <ul>
        ${footer.navigation.links.map(link => `<li><a href="${link.href}">${link.label}</a></li>`).join('')}
      </ul>
    </div>
    <div class="footer-col">
      <div class="footer-col-title">${footer.services.title}</div>
      <ul>
        ${footer.services.links.map(link => `<li><a href="${link.href}">${link.label}</a></li>`).join('')}
      </ul>
    </div>
    <div class="footer-col">
      <div class="footer-col-title">${footer.contact.title}</div>
      <ul>
        ${footer.contact.links.map(link => `<li><a href="${link.href}">${link.label}</a></li>`).join('')}
      </ul>
    </div>
  `;
  
  document.getElementById('footerCopy').textContent = footer.copyright;
  document.getElementById('footerTagline').textContent = footer.tagline;
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', initCMS);
