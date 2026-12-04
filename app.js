const appScript = document.querySelector('script[src$="app.js"]');
const siteRootUrl = new URL('.', appScript.src);

function assetUrl(path) {
  return new URL(`assets/${path.replace(/^assets\//, '')}`, siteRootUrl).href;
}

function cleanRouteUrl(hashRoute) {
  const route = hashRoute.replace(/^#\/?/, '').replace(/^\/+|\/+$/g, '');
  return new URL(route ? `${route}/` : './', siteRootUrl).pathname;
}

function applyCleanRoutes(scope = document) {
  scope.querySelectorAll('a[href^="#/"]').forEach(link => {
    link.setAttribute('href', cleanRouteUrl(link.getAttribute('href')));
  });
}

function currentRouteParts() {
  const rootPath = decodeURIComponent(siteRootUrl.pathname);
  let path = decodeURIComponent(window.location.pathname);
  if (path.startsWith(rootPath)) path = path.slice(rootPath.length);
  return path.replace(/index\.html$/i, '').split('/').filter(Boolean);
}

const company = {
  phone: '+918500236688', phoneLabel: '+91 85002 36688',
  additionalPhone: '+919440083166', additionalPhoneLabel: '+91 94400 83166',
  landline: '+914023095559', landlineLabel: '040-23095559',
  whatsapp: 'https://wa.me/918500236688',
  location: 'https://share.google/a91lMowz6SQ2Umb3z',
  address: "78/B/3, Phase VI, IDA, Jeedimetla, Hyderabad, Telangana – 500055, India.",
  coordinates: [17.52072, 78.4468], // IDA Jeedimetla map centre; replace with the exact IEC pin when confirmed.
  email: ''
};

const productSlugs = ["motor-control-center","power-control-center","programmable-logic-control","automatic-power-factor-correction","automation-panels","draw-out-panels","breaker-panels","specialised-panels"];
const productImageSizes = {
  "motor-control-center": [1454, 1082], "power-control-center": [1451, 1084],
  "programmable-logic-control": [1450, 1085], "automatic-power-factor-correction": [1452, 1083],
  "automation-panels": [1451, 1084], "draw-out-panels": [1463, 1075],
  "breaker-panels": [1412, 1114], "specialised-panels": [700, 700]
};
const products = productSlugs.map((slug, index) => ({
  slug,
  name: finalContent[slug][0].title,
  label: finalContent.products[1].cards[index].title,
  short: finalContent.products[1].cards[index].paragraphs[0],
  image: assetUrl(`${slug}.webp`),
  imageWidth: productImageSizes[slug][0],
  imageHeight: productImageSizes[slug][1],
  imageClass: 'panel-product-art',
  number: String(index + 1).padStart(2, '0')
}));
// No replacement copy was supplied for this existing page.
const distributionBoard = { ...{
  "slug": "distribution-boards",
  "name": "Electrical Distribution Boards (DBs) and Distribution Boxes",
  "short": "IEC Distribution Boards provide organized distribution of electrical power to multiple outgoing circuits, with suitable switching and protection devices.",
  "intro": "Distribution boards are available in single-phase and three-phase configurations and may be designed for lighting, socket outlets, machinery or dedicated equipment. Depending on the load and installation requirements, they can include MCBs, MCCBs, RCCBs, RCBOs, isolators, busbars and neutral/earth terminals.",
  "bullets": [
    "Organized distribution of outgoing circuits.",
    "Individual circuit protection and isolation.",
    "Configurable single-phase and three-phase arrangements.",
    "Compact wall-mounted or floor-mounted options.",
    "Metal or suitable non-metallic enclosures according to application.",
    "Clear circuit identification and maintenance access."
  ],
  "specifications": [
    "Supply",
    "Typically 230 V single-phase or 415 V three-phase",
    "Outgoing ways",
    "Examples: 4, 6, 8, 12, 16, 18, 24 or customized",
    "Incomer",
    "Isolator, MCB or MCCB as specified",
    "Outgoing protection",
    "MCB, MCCB, RCCB or RCBO as required",
    "Enclosure",
    "Metal or suitable non-metallic enclosure",
    "Protection rating",
    "IP30, IP42, IP54, IP55 or application-specific",
    "Mounting",
    "Flush, surface or floor-mounted, as designed"
  ],
  "applicationText": "Commercial buildings, offices, factories, workshops, residential developments, warehouses, lighting systems and utility areas.",
  "label": "Distribution Boards",
  "components": "MCBs, MCCBs, RCCBs, RCBOs, isolators, busbars and neutral/earth terminals."
}, image: assetUrl('distribution-boards.jpeg'), imageWidth: 1254, imageHeight: 1254, imageClass: 'distribution-board-photo', number: '09' };

const industries = [
  {
    "slug": "manufacturing",
    "name": "Manufacturing & Process Industries"
  },
  {
    "slug": "solar-renewable",
    "name": "Solar & Renewable Energy"
  },
  {
    "slug": "pharma-chemical-food",
    "name": "Pharmaceutical, Chemical & F&B"
  },
  {
    "slug": "water-wastewater",
    "name": "Water & Wastewater Treatment"
  },
  {
    "slug": "material-handling",
    "name": "Pumps, Motors & Material Handling"
  },
  {
    "slug": "process-machine-automation",
    "name": "Process & Machine Automation"
  },
  {
    "slug": "utilities-energy",
    "name": "Utilities & Energy Management"
  }
];
const industryVisuals = {
  manufacturing: { image: 'industries/manufacturing.webp', alt: 'Technician wiring an industrial electrical panel', width: 1100, height: 1100 },
  'solar-renewable': { image: 'industries/solar-renewable.webp', alt: 'Solar panels and electrical control equipment', width: 1100, height: 619 },
  'pharma-chemical-food': { image: 'industries/pharma-chemical-food.webp', alt: 'Stainless process equipment in a clean manufacturing facility', width: 1100, height: 563 },
  'water-wastewater': { image: 'industries/water-wastewater.webp', alt: 'Water treatment basins, pumps and plant controls', width: 1100, height: 619 },
  'material-handling': { image: 'industries/material-handling.webp', alt: 'Conveyor systems and motor equipment in a warehouse', width: 1100, height: 619 },
  'utilities-energy': { image: 'industries/utilities-energy.webp', alt: 'Electrical substation switchgear and utility equipment', width: 1100, height: 619 }
};
function industryVisual(slug, decorative = false) {
  const visual = industryVisuals[slug] || industryVisuals.manufacturing;
  return `<img class="industry-image" src="${assetUrl(visual.image)}" alt="${decorative ? '' : escapeHTML(visual.alt)}"${decorative ? ' aria-hidden="true"' : ''} loading="lazy" width="${visual.width}" height="${visual.height}">`;
}
const clients = [
  {
    "name": "Puzzolana Machinery Fabricators",
    "image": "clients/puzzolana.webp"
  },
  {
    "name": "Lotus Chocolates Company Pvt. Ltd.",
    "image": "clients/lotus.webp"
  },
  {
    "name": "Tirumala Tirupati Devasthanams",
    "image": "clients/tirumala-tirupati-devasthanams.webp"
  },
  {
    "name": "Dr. Reddy's Laboratories",
    "image": "clients/dr-reddys.webp"
  },
  {
    "name": "MSN Laboratories",
    "image": "clients/msn.webp"
  },
  {
    "name": "Honour Labs",
    "image": "clients/honour.webp"
  },
  {
    "name": "UltraTech Cement",
    "image": "clients/ultratech.webp"
  },
  {
    "name": "BHEL – Hyderabad",
    "image": "clients/bhel.webp"
  },
  {
    "name": "Airports Authority of India – Shamshabad / Kolhapur",
    "image": "clients/airports-authority.webp"
  },
  {
    "name": "HITEX Exhibition Centre",
    "image": "clients/hitex.webp"
  },
  {
    "name": "HPCL",
    "image": "clients/hpcl.webp"
  },
  {
    "name": "Nagarjuna Fertilizers & Chemicals Ltd.",
    "image": "clients/nagarjuna-fertilizers.webp"
  },
  {
    "name": "Hard Case Engineering",
    "image": "clients/hard-case-engineering.webp"
  },
  {
    "name": "Indian Air Force – Begumpet",
    "image": "clients/indian-air-force.webp"
  },
  {
    "name": "Toshiba",
    "image": "clients/toshiba.webp"
  },
  {
    "name": "MEIL",
    "image": "clients/meil.webp"
  },
  {
    "name": "Jaypee Group",
    "image": "clients/jaypee.webp"
  },
  {
    "name": "Reserve Bank of India – Hyderabad",
    "image": "clients/reserve-bank.webp"
  },
  {
    "name": "Steel Authority of India Ltd. (SAIL) – Hyderabad / Vizag",
    "image": "clients/sail.webp"
  },
  {
    "name": "Metrochem",
    "image": "clients/client-08.webp"
  },
  {
    "name": "DRDO",
    "image": "clients/drdo.webp"
  },
  {
    "name": "Sree Rajeshwari Dairy Products (India) Pvt. Ltd.",
    "image": null
  },
  {
    "name": "Triomech Engineering Pvt. Ltd.",
    "image": null
  },
  {
    "name": "AP Poultry Equipments",
    "image": null
  },
  {
    "name": "Sowbhagya Confectionery Pvt. Ltd.",
    "image": null
  }
].map(client => ({ ...client, image: client.image ? assetUrl(client.image) : null }));
const clientsPagePriority = [
  'puzzolana.webp',
  'lotus.webp',
  'tirumala-tirupati-devasthanams.webp',
  'indian-air-force.webp',
  'hitex.webp',
  'msn.webp',
  'dr-reddys.webp',
  'Metrochem',
  'honour.webp',
  'ultratech.webp',
  'jaypee.webp',
  'meil.webp',
  'toshiba.webp',
  'airports-authority.webp',
  'reserve-bank.webp',
  'sail.webp',
  'DRDO',
  'bhel.webp',
  'hpcl.webp'
];
function clientsForClientsPage() {
  const ordered = clientsPagePriority
    .map(key => clients.find(client => client.name === key || client.image?.endsWith(`/assets/clients/${key}`)))
    .filter(Boolean);
  return [...ordered, ...clients.filter(client => !ordered.includes(client))];
}
const brands = [
  {
    "name": "Siemens",
    "image": "brands/siemens.webp"
  },
  {
    "name": "ABB",
    "image": "brands/abb.webp"
  },
  {
    "name": "Schneider Electric",
    "image": "brands/schneider-electric.webp"
  },
  {
    "name": "Danfoss",
    "image": "brands/danfoss.webp"
  },
  {
    "name": "Lauritz Knudsen (LK)",
    "image": "brands/lauritz-knudsen.webp"
  },
  {
    "name": "Polycab",
    "image": "brands/polycab.webp"
  },
  {
    "name": "Legrand",
    "image": "brands/legrand.webp"
  },
  {
    "name": "Havells",
    "image": "brands/havells.webp"
  },
  {
    "name": "Elemeasure",
    "image": "brands/elemeasure.webp"
  },
  {
    "name": "Elmex",
    "image": "brands/elmex.webp"
  }
].map(brand => ({ ...brand, image: assetUrl(brand.image) }));

const projectLocations = [
  { name: 'Puzzolana', location: 'Jeedimetla, Hyderabad, Telangana, India', coordinates: [17.5204106, 78.4514486], region: 'india', mapUrl: 'https://share.google/1dOr9x51o8c5hKmgf' },
  { name: 'Lotus Chocolate', location: 'Bollaram, Sangareddy, Telangana, India', coordinates: [17.5542504, 78.3530366], region: 'india', mapUrl: 'https://share.google/DZBLCzAfZalg5JsAy' },
  { name: 'MSN Laboratories, Unit IV', location: 'Mekaguda, Telangana, India', coordinates: [17.1005709, 78.2813500], region: 'india', mapUrl: 'https://share.google/KXKPtgWMkaVoXKE8U' },
  { name: 'MSN Laboratories, Formulation Unit II', location: 'Nandigama, Telangana, India', coordinates: [17.1202827, 78.2565965], region: 'india', mapUrl: 'https://share.google/dy3PW77GYrb5RpW91' },
  { name: 'MSN Laboratories, Unit VI', location: 'Burgula, Telangana, India', coordinates: [16.9778961, 78.2181897], region: 'india', mapUrl: 'https://share.google/nkusmTIApnOOb9Xnu' },
  { name: 'MSN Laboratories', location: 'Kondapur, Hyderabad, Telangana, India', coordinates: [17.4587912, 78.3730556], region: 'india', mapUrl: 'https://share.google/mJTpbaZNST4L8lo3w' },
  { name: 'UltraTech Cement, Balaji Cement Works', location: 'Budawada, Andhra Pradesh, India', coordinates: [16.8760976, 80.0302217], region: 'india', mapUrl: 'https://share.google/LX0UTMAXOPCeGDZ8c' },
  { name: 'UltraTech Cement, Reddipalayam Cement Works', location: 'Ariyalur, Tamil Nadu, India', coordinates: [11.1095494, 79.1640325], region: 'india', mapUrl: 'https://share.google/pBZOGHd987vYF7GYp' },
  { name: 'TTD', location: 'Tirumala, Andhra Pradesh, India', coordinates: [13.6868214, 79.3524064], region: 'india', mapUrl: 'https://share.google/XA2bxgAZKVenUQyTc' },
  { name: 'Reserve Bank of India', location: 'Saifabad, Hyderabad, Telangana, India', coordinates: [17.4053695, 78.4668370], region: 'india', mapUrl: 'https://share.google/QkCOr0ZW3OxKMUEUf' },
  { name: 'Rajiv Gandhi International Airport', location: 'Shamshabad, Telangana, India', coordinates: [17.2403, 78.4294], region: 'india', mapUrl: 'https://share.google/c6Q6kNMmkhwckUGIU' },
  { name: 'Begumpet Airport', location: 'Hyderabad, Telangana, India', coordinates: [17.4540314, 78.4696730], region: 'india', mapUrl: 'https://share.google/5Wi4okTduZ80q2o8x' },
  { name: 'Chhatrapati Rajaram Maharaj Airport', location: 'Kolhapur, Maharashtra, India', coordinates: [16.6656574, 74.2894668], region: 'india', mapUrl: 'https://share.google/9CMsnzSITxgcF7WtQ' },
  { name: 'SAIL Hyderabad Yard', location: 'Nagulapalli, Telangana, India', coordinates: [17.464833, 78.221556], region: 'india', mapUrl: 'https://share.google/rn9L78SEDsMwVVZTz' },
  { name: 'SAIL Vizag', location: 'Visakhapatnam, Andhra Pradesh, India', coordinates: [17.6935526, 83.2921297], region: 'india', mapUrl: 'https://share.google/YN99oUhFYGgdLx8wt' },
  { name: 'DRDO', location: 'Kanchanbagh, Hyderabad, Telangana, India', coordinates: [17.3280563, 78.5001695], region: 'india', mapUrl: 'https://share.google/T48bqQfL9OmysOT4w' },
  { name: 'BHEL', location: 'Ramachandrapuram, Hyderabad, Telangana, India', coordinates: [17.5086345, 78.3018685], region: 'india', mapUrl: 'https://share.google/yHlJcGRvIazpqIaFV' },
  { name: 'HITEX', location: 'Hyderabad, Telangana, India', coordinates: [17.4710458, 78.3743425], region: 'india', mapUrl: 'https://share.google/xp4ptFHKqzg4gXh6B' },
  { name: 'MEIL', location: 'Balanagar, Hyderabad, Telangana, India', coordinates: [17.4768224, 78.4219645], region: 'india', mapUrl: 'https://share.google/dnX9Ie0bbPA8HIr7E' },
  { name: 'Chorus Labs', location: 'Kukatpally, Hyderabad, Telangana, India', coordinates: [17.4930841, 78.4054408], region: 'india', mapUrl: 'https://share.google/u5gq1AIoFCTKgaCxW' },
  { name: 'YMC India', location: 'Jeedimetla, Hyderabad, Telangana, India', coordinates: [17.5204106, 78.4514486], region: 'india', mapUrl: 'https://share.google/FNemnqXKLNg1LqWwK' },
  { name: 'Bangladesh', location: 'Meghnaghat, Bangladesh', coordinates: [23.6085678, 90.6013600], region: 'international', mapUrl: 'https://share.google/wW1xjJAIJ3Kpp3zFB' },
  { name: 'Sudan', location: 'Sudan', coordinates: [14.5844444, 29.4917691], region: 'international', mapUrl: 'https://share.google/riBwUrzjCqPlGAKk4' },
  { name: 'Zambia', location: 'Zambia', coordinates: [-14.5189121, 27.5589884], region: 'international', mapUrl: 'https://share.google/az2tvMFYX4xYVReF0' },
  { name: 'Muscat', location: 'Muscat, Oman', coordinates: [23.5880307, 58.3828717], region: 'international', mapUrl: 'https://maps.app.goo.gl/KQBMTGxZczYnEJkp6' },
  { name: 'Fujairah', location: 'Fujairah, United Arab Emirates', coordinates: [25.1220701, 56.3345481], region: 'international', mapUrl: 'https://maps.app.goo.gl/U49scrUWAb9HJ9UW7' }
];

const aboutLinks = [
  ['Company', '#/about'], ['Engineering & Manufacturing', '#/about/process'], ['Quality & Certifications', '#/about/quality']
];
const productLinks = [['All products', '#/products'], ...products.map(p => [p.label, `#/products/${p.slug}`]), [distributionBoard.label, '#/products/distribution-boards']];
const industryLinks = [['All industries', '#/industries'], ...industries.map(i => [i.name, `#/industries/${i.slug}`])];

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
const paragraphs = items => items.map(text => `<p>${escapeHTML(text)}</p>`).join('');
const heading = (section, tag = 'h2') => section.title ? `<${tag}>${escapeHTML(section.title).replace(/\n/g, '<br>')}</${tag}>` : '';
const sectionHead = section => `<div class="section-head"><div>${heading(section)}</div><div>${paragraphs(section.paragraphs)}</div></div>`;
const textLink = (label, route, extraClass = '') => `<a class="text-link ${extraClass}" href="${route}">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`;
const pageHero = (unused, title, copy, parent = '', className = '') => `<section class="page-hero ${className}"><div class="shell">
  <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a>${parent ? `<span aria-hidden="true">/</span><span>${escapeHTML(parent)}</span>` : ''}</nav>
  <h1>${escapeHTML(title)}</h1>${copy ? `<p>${escapeHTML(copy)}</p>` : ''}
</div></section>`;
const introHero = (section, parent, className = '') => pageHero('', section.title, section.paragraphs[0], parent, className);

function productVisual(product, eager = false) {
  return product.image
    ? `<img src="${product.image}" class="${product.imageClass || ''}" alt="${escapeHTML(product.label)}" loading="${eager ? 'eager' : 'lazy'}" width="${product.imageWidth || 900}" height="${product.imageHeight || 680}">`
    : '<div class="product-placeholder"><span aria-hidden="true">DB</span><strong>Distribution boards</strong><small>Product photography coming soon</small></div>';
}
function productCard(product, copy, cta) {
  return `<a class="product-card" href="#/products/${product.slug}">
    <span class="number" aria-hidden="true">${product.number}</span><div class="product-image">${productVisual(product)}</div>
    <div><h3>${escapeHTML(copy.title)}</h3>${paragraphs(copy.paragraphs)}<span class="text-link">${escapeHTML(cta)} <span aria-hidden="true">↗</span></span></div>
  </a>`;
}
function infoCards(items, className = 'cards-grid') {
  return `<div class="${className}">${items.map(item=>`<div class="info-card"><h3>${escapeHTML(item.title)}</h3>${paragraphs(item.paragraphs)}</div>`).join('')}</div>`;
}
function logoGrid(items, linked = false) {
  return `<div class="client-grid">${items.map(item=>`<${linked ? 'a href="#/clients"' : 'div'} class="client-card ${item.image ? '' : 'client-card-text'}">${item.image ? `<img src="${item.image}" alt="${escapeHTML(item.name)}" loading="lazy">` : ''}<span>${escapeHTML(item.name)}</span></${linked ? 'a' : 'div'}>`).join('')}</div>`;
}
function clientMarquee() {
  const group = duplicate => `<div class="client-marquee-group" ${duplicate ? 'aria-hidden="true"' : 'role="list"'}>${clients.map(client=>`<div class="client-card ${client.image ? '' : 'client-card-text'}" role="listitem">${client.image ? `<img src="${client.image}" alt="" width="220" height="65" loading="eager" decoding="async" fetchpriority="low">` : ''}<span>${escapeHTML(client.name)}</span></div>`).join('')}</div>`;
  return `<div class="client-marquee-shell" data-client-marquee>
    <div class="client-marquee" tabindex="0" role="region" aria-label="IEC clients">
      <div class="client-marquee-track" style="--marquee-duration: ${clients.length * 5}s">${group(false)}${group(true)}</div>
    </div>
  </div>`;
}
function ctaBand(title, copy, label = 'Send an Enquiry', secondary = 'Call Us') {
  return `<section class="cta-band"><div class="shell"><div class="cta-panel"><h2>${escapeHTML(title)}</h2><p>${escapeHTML(copy)}</p><div class="button-row"><a class="button button-primary" href="#/contact">${escapeHTML(label)} <span aria-hidden="true">↗</span></a><a class="button button-secondary" href="tel:${company.phone}">${escapeHTML(secondary)}</a></div></div></div></section>`;
}
const finalCTA = section => ctaBand(section.title, section.paragraphs[0], section.cta, section.secondary);
function homePage() {
  const [hero, quick, about, range, sectors, process, customer, cta] = finalContent.home;
  const heroLines = hero.title.split('\n');
  return `<section class="hero"><div class="shell hero-grid">
    <div class="hero-content"><h1>${escapeHTML(heroLines[0])}<br><span>${escapeHTML(heroLines[1])}</span></h1>
      <p class="hero-copy">${escapeHTML(hero.paragraphs[0])}</p>
      <div class="button-row"><a class="button button-primary" href="#/products">${escapeHTML(hero.cta)} <span aria-hidden="true">↗</span></a><a class="button button-secondary" href="#/contact">${escapeHTML(hero.secondary)}</a></div>
    </div><figure class="hero-media"><img src="${assetUrl('hero-engineering.webp')}" alt="Aerial view of a blue-and-white IEC delivery truck on a forest road" width="1024" height="1536" fetchpriority="high"></figure>
  </div></section>
  <div class="capability-bar"><div class="shell"><span>${escapeHTML(quick.label)}</span>${quick.cards.map((card,index)=>`<a href="#/products/${['power-control-center','motor-control-center','automation-panels'][index]}">${escapeHTML(card.title)} <span aria-hidden="true">↗</span></a>`).join('')}</div></div>
  <section class="section"><div class="shell"><div class="intro-grid"><div class="intro-copy">${heading(about)}${paragraphs(about.paragraphs)}</div><div class="intro-visual"><img class="panel-product-art" src="${assetUrl('power-control-center.webp')}" alt="Power Control Centre (PCC) Panels" loading="lazy" width="1451" height="1084"></div></div><div class="section-cta">${textLink(about.cta, '#/about')}</div></div></section>
  <section class="section"><div class="shell">${sectionHead(range)}<div class="product-rail">${range.cards.map((card,index)=>productCard(products[index],card,range.cardCTA)).join('')}</div><div class="section-cta">${textLink(range.cta, '#/products')}</div></div></section>
  <section class="section"><div class="shell">${sectionHead(sectors)}<div class="industry-grid">${sectors.cards.map((card,index)=>{ const slug=['manufacturing','solar-renewable','pharma-chemical-food','water-wastewater','material-handling','utilities-energy'][index]; return `<a class="industry-card" href="#/industries/${slug}">${industryVisual(slug,true)}<h3>${escapeHTML(card.title)}</h3>${paragraphs(card.paragraphs)}</a>`; }).join('')}</div></div></section>
  <section class="section"><div class="shell"><div class="process-wrap"><div>${heading(process)}${paragraphs(process.paragraphs)}<div class="process-list">${process.cards.map((card,index)=>`<div class="process-step"><strong aria-hidden="true">0${index+1}</strong><div><h3>${escapeHTML(card.title)}</h3>${paragraphs(card.paragraphs)}</div></div>`).join('')}</div></div><div class="process-visual"><img src="${assetUrl('power-grid.webp')}" alt="Electrical power infrastructure" loading="lazy"></div></div><div class="section-cta">${textLink(process.cta, '#/about/process')}</div></div></section>
  <section class="section"><div class="shell">${sectionHead(customer)}${clientMarquee()}<div class="section-cta">${textLink(customer.cta, '#/clients')}</div></div></section>
  ${finalCTA(cta)}`;
}

function projectFootprintSection() {
  const reach = finalContent.company[3];
  const labels = reach['Map Filters'].split(' | ');
  return `<section class="section footprint-section" aria-labelledby="footprint-title"><div class="shell">
    <div class="footprint-heading"><div><h2 id="footprint-title">${escapeHTML(reach.title)}</h2></div>${paragraphs(reach.paragraphs)}</div>
    <div class="footprint-panel"><div class="footprint-intro">
      <h3>${escapeHTML(reach['Map Heading'])}</h3><p>${escapeHTML(reach['Map Supporting Text'])}</p>
      <div class="map-filters" aria-label="Filter project locations">${labels.map((label,index)=>`<button type="button" class="map-filter ${index===0?'active':''}" data-map-filter="${['all','india','international'][index]}" aria-pressed="${index===0}">${escapeHTML(label)}</button>`).join('')}</div>
      <div class="map-legend"><span><i class="legend-dot india" aria-hidden="true"></i> India</span><span><i class="legend-dot international" aria-hidden="true"></i> International</span></div>
    </div><div class="project-map-wrap"><div id="project-map" class="project-map" role="region" aria-label="Interactive map of IEC project locations" tabindex="0"><div class="map-loading"><span aria-hidden="true"></span> Loading project map…</div></div><p class="map-instruction">Use <strong>+</strong>/<strong>−</strong>, scroll or a two-finger trackpad gesture while hovering the map. Pinch with two fingers on mobile.</p></div></div>
  </div></section>`;
}
function aboutPage(section = 'company') {
  const sections = finalContent[section];
  if (!['company','process','quality'].includes(section) || !sections) return notFound();
  let html = introHero(sections[0], 'About', section === 'company' ? 'company-page-hero' : '');
  if (section === 'company') {
    const overview = sections[1];
    html += `<section class="section"><div class="shell story-grid"><div class="story-copy">${heading(overview)}${paragraphs(overview.paragraphs)}</div><div class="story-media"><img class="panel-product-art" src="${assetUrl('power-control-center.webp')}" alt="Power Control Centre (PCC) Panels" loading="lazy" width="1451" height="1084"></div></div></section>`;
    html += `<section class="section"><div class="shell"><div class="editorial-image-head"><div>${sectionHead(sections[2])}</div><div class="process-visual">${industryVisual('manufacturing')}</div></div>${infoCards(sections[2].cards,'value-grid')}</div></section>`;
    html += projectFootprintSection() + finalCTA(sections[4]);
  } else if (section === 'process') {
    html += `<section class="section"><div class="shell"><div class="editorial-image-head"><div>${sectionHead(sections[1])}</div><div class="process-visual">${industryVisual('manufacturing')}</div></div>${infoCards(sections[1].cards)}</div></section>` + finalCTA(sections[2]);
  } else {
    html += `<section class="section"><div class="shell"><div class="editorial-image-head"><div>${sectionHead(sections[1])}</div><div class="process-visual">${industryVisual('manufacturing')}</div></div>${infoCards(sections[1].cards,'value-grid')}</div></section>
    <section class="section"><div class="shell">${sectionHead(sections[2])}<ul class="document-categories">${sections[2]['Document Categories'].map(item=>`<li>${escapeHTML(item)}</li>`).join('')}</ul></div></section>
    <section class="section"><div class="shell content-prose">${heading(sections[3])}${paragraphs(sections[3].paragraphs)}</div></section>` + finalCTA(sections[4]);
  }
  return html;
}
function productsPage(slug) {
  if (slug === 'distribution-boards') return legacyDistributionPage(slug);
  if (!slug) {
    const sections = finalContent.products;
    return introHero(sections[0], 'Products') + `<section class="section"><div class="shell">${sectionHead(sections[1])}<div class="product-rail">${sections[1].cards.map((card,index)=>productCard(products[index],card,sections[1].cardCTA)).join('')}${productCard(distributionBoard, { title: distributionBoard.label, paragraphs: [distributionBoard.short] }, sections[1].cardCTA)}</div></div></section>` + finalCTA(sections[2]);
  }
  const sections = finalContent[slug], product = products.find(p=>p.slug===slug);
  if (!sections || !product) return notFound();
  return introHero(sections[0], 'Products') +
    `<section class="section"><div class="shell detail-grid"><div class="detail-media">${productVisual(product,true)}</div><div class="detail-copy">${heading(sections[1])}${paragraphs(sections[1].paragraphs)}</div></div></section>
    <section class="section"><div class="shell">${sectionHead(sections[2])}${infoCards(sections[2].cards,'value-grid')}</div></section>
    <section class="section"><div class="shell">${sectionHead(sections[3])}${infoCards(sections[3].cards)}</div></section>` + finalCTA(sections[4]);
}

function legacyDistributionPage(slug) {
  const p = slug === distributionBoard.slug ? distributionBoard : null;
  if (!p) return notFound();
  const rows = [];
  for (let i = 0; i < p.specifications.length; i += 2) rows.push(`<tr><th scope="row">${p.specifications[i]}</th><td>${p.specifications[i + 1]}</td></tr>`);
  return pageHero('IEC product range', p.name, p.short, 'Products') + `
    <section class="section"><div class="shell detail-grid"><div class="detail-media distribution-board-media">${productVisual(p, true)}</div><div class="detail-copy"><span class="eyebrow">${p.number} / ${String(products.length).padStart(2,'0')}</span><h2>Designed around your operation.</h2><p>${p.intro}</p><div class="button-row"><a class="button button-primary" href="#/contact">Discuss this product ↗</a><a class="button button-secondary" href="#/products">All products</a></div></div></div></section>
    <section class="section"><div class="shell product-information"><div><span class="eyebrow">Features & benefits</span><h2>Built for the details.</h2><ul class="bullet-list">${p.bullets.map(b=>`<li>${b}</li>`).join('')}</ul></div><div><span class="eyebrow">Typical applications</span><h2>Where it works.</h2><p>${p.applicationText}</p><h3>Components & configuration</h3><p>${p.components}</p><p class="caption">Component makes and models are selected against the approved bill of materials and IEC’s confirmed supply and support capability. No brand partnership is implied.</p></div></div></section>
    <section class="section"><div class="shell"><div class="section-head"><div><span class="eyebrow">Technical overview</span><h2>Configuration, made clear.</h2></div><p>Illustrative options from the product brief. Final ratings, fault levels, protection, compliance and availability require IEC’s project-specific engineering confirmation.</p></div><table class="spec-table"><caption>${p.label} — illustrative configurations, not guaranteed ratings</caption><tbody>${rows.join('')}</tbody></table></div></section>` + ctaBand('Let’s define your configuration.', 'Talk to IEC about ratings, layout, component preferences and control requirements.', 'Send your requirement');
}


function relevantProduct(title) {
  if (/Distribution Board/i.test(title)) return distributionBoard;
  if (/MCC|Motor Control Centre/i.test(title)) return products[0];
  if (/PCC|Power Control Centre/i.test(title)) return products[1];
  if (/PLC/i.test(title)) return products[2];
  if (/APFC/i.test(title)) return products[3];
  if (/Automation/i.test(title)) return products[4];
  if (/Breaker/i.test(title)) return products[6];
  return products[7];
}
function industriesPage(slug) {
  if (!slug) {
    const sections = finalContent.industries;
    const industrySlugs = ['manufacturing','solar-renewable','pharma-chemical-food','water-wastewater','material-handling','utilities-energy'];
    return introHero(sections[0], 'Industries') + `<section class="section"><div class="shell">${sectionHead(sections[1])}<div class="industry-grid">${sections[1].cards.map((card,index)=>`<a class="industry-card" href="#/industries/${industrySlugs[index]}">${industryVisual(industrySlugs[index],true)}<h3>${escapeHTML(card.title)}</h3>${paragraphs(card.paragraphs)}<span class="text-link">${escapeHTML(sections[1].cardCTA)}</span></a>`).join('')}</div></div></section>` + finalCTA(sections[2]);
  }
  const industry = industries.find(item=>item.slug===slug), sections = finalContent[slug];
  if (!industry || !sections) return notFound();
  return introHero(sections[0], 'Industries') +
    `<section class="section"><div class="shell story-grid"><div class="story-copy">${heading(sections[1])}${paragraphs(sections[1].paragraphs)}</div><div class="process-visual industry-visual">${industryVisual(slug)}</div></div></section>
    <section class="section"><div class="shell">${sectionHead(sections[2])}${infoCards(sections[2].cards,'value-grid')}</div></section>
    <section class="section"><div class="shell">${sectionHead(sections[3])}<div class="product-directory">${sections[3].cards.map(card=>{ const product = relevantProduct(card.title); return `<a class="directory-card" href="#/products/${product.slug}"><div class="directory-visual">${productVisual(product)}</div><div><h3>${escapeHTML(card.title)}</h3>${paragraphs(card.paragraphs)}</div></a>`; }).join('')}</div>${textLink(sections[3].cardCTA || sections[3].cta, '#/products', 'range-link')}</div></section>` + finalCTA(sections[4]);
}
function clientsPage() {
  const sections = finalContent.clients;
  return introHero(sections[0], 'Our Clients') +
    `<section class="section"><div class="shell">${sectionHead(sections[1])}${logoGrid(clientsForClientsPage())}</div></section>
    <section class="section"><div class="shell">${sectionHead(sections[2])}${logoGrid(brands)}</div></section>` + finalCTA(sections[3]);
}

function contactPage() {
  const icons = {
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6.06-6.06A19.8 19.8 0 0 1 2.06 4.14 2 2 0 0 1 4.05 1.96h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.03 9.86a16 16 0 0 0 6.1 6.1l1.27-1.27a2 2 0 0 1 2.1-.45c.9.35 1.84.58 2.8.7a2 2 0 0 1 1.7 1.98z"/></svg>',
    message: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4 8.5 8.5 0 0 1-3.6-.9L3 20l1.1-5.1a8.3 8.3 0 1 1 16.9-3.4z"/><path d="M8.5 9.5c.5 2 2 3.5 4 4l1.2-1.2 2.1 1c-.4 1.2-1.4 1.8-2.6 1.7-3.5-.5-6-3-6.5-6.5-.1-1.2.5-2.2 1.7-2.6l1 2.1z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    address: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg>'
  };
  const contact = (kind, label, value, href = '', external = false, caption = '') => {
    const tag = href ? 'a' : 'div';
    return `<${tag} class="contact-card contact-card-${kind}"${href ? ` href="${href}"${external ? ' target="_blank" rel="noreferrer"' : ''}` : ''}><span class="contact-icon" aria-hidden="true">${icons[kind]}</span><span class="contact-card-copy"><small>${label}</small><strong>${escapeHTML(value)}</strong>${caption ? `<span class="caption">${escapeHTML(caption)}</span>` : ''}</span></${tag}>`;
  };
  const emailCard = company.email
    ? contact('email', 'Email', company.email, `mailto:${company.email}`)
    : contact('email', 'Email', 'New company email coming soon', '', false, 'Please call or WhatsApp the team for now.');
  const officeHours = [
    ['Monday', '9 AM–5:30 PM'],
    ['Tuesday', '9 AM–5:30 PM'],
    ['Wednesday', '9 AM–5:30 PM'],
    ['Thursday', '9 AM–5:30 PM'],
    ['Friday', '9 AM–5:30 PM'],
    ['Saturday', '9 AM–5:30 PM'],
    ['Sunday', 'Closed']
  ];
  return `<section class="page-hero contact-page-hero"><div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a></nav>
      <h1>Your next project starts here.</h1>
      <div class="contact-hero-frame">
        <img src="${assetUrl('contact/contact-hero.webp')}" alt="An Indian electrical engineer discussing a project with a customer in a panel manufacturing facility" width="1536" height="1024" fetchpriority="high" decoding="async">
        <div class="contact-hero-card">
          <p>Tell us what you need to power, protect or control. Let's find the right solution.</p>
          <a class="button button-primary contact-hero-cta" href="${company.whatsapp}" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
      </div>
    </div></section>
    <section class="section contact-section"><div class="shell">
      <div class="contact-section-intro"><h2>Speak with the team.</h2><p>Share available ratings, SLDs, load lists, control philosophy or site constraints to help us understand your requirement.</p></div>
      <div class="contact-grid"><div class="contact-info-column"><div class="contact-list">
          ${contact('phone', 'Primary phone', company.phoneLabel, `tel:${company.phone}`)}
          ${contact('phone', 'Additional phone', company.additionalPhoneLabel, `tel:${company.additionalPhone}`)}
          ${contact('phone', 'Landline', company.landlineLabel, `tel:${company.landline}`)}
          ${contact('message', 'WhatsApp', 'Start a conversation', company.whatsapp, true)}
          ${emailCard}
          ${contact('address', 'Address', company.address, company.location, true)}
        </div>
        <section class="office-hours-panel" aria-labelledby="office-hours-title">
          <div class="office-hours-heading"><span class="office-hours-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><h3 id="office-hours-title">Office hours</h3></div>
          <dl class="office-hours-list">${officeHours.map(([day, hours]) => `<div${hours === 'Closed' ? ' class="office-hours-closed"' : ''}><dt>${day}</dt><dd>${hours}</dd></div>`).join('')}</dl>
        </section>
      </div>
    <form class="contact-form" id="contact-form"><h2>Share your project brief.</h2><p>${company.email ? 'Prepare a message in your email app.' : 'Prepare a message in WhatsApp. Review it before you send.'}</p>
      <div class="field-grid two"><div class="field"><label for="name">Name *</label><input id="name" name="name" required autocomplete="name" maxlength="120"></div><div class="field"><label for="company">Company *</label><input id="company" name="company" required autocomplete="organization" maxlength="180"></div></div>
      <div class="field-grid two"><div class="field"><label for="email">Work email *</label><input id="email" type="email" name="email" required autocomplete="email" maxlength="254"></div><div class="field"><label for="phone">Phone</label><input id="phone" type="tel" name="phone" autocomplete="tel" maxlength="40"></div></div>
      <div class="field"><label for="interest">Requirement</label><select id="interest" name="interest"><option>Electrical panel requirement</option>${[...products, distributionBoard].map(p=>`<option>${escapeHTML(p.label)}</option>`).join('')}<option>General enquiry</option></select></div>
      <div class="field"><label for="message">Project details *</label><textarea id="message" name="message" required maxlength="4000" placeholder="Application, ratings, quantity, location and timeline."></textarea></div>
      <div class="button-row"><button class="button button-primary" type="submit">${company.email ? 'Prepare email' : 'Continue to WhatsApp'} <span aria-hidden="true">↗</span></button></div>
    </form></div></div></section><section class="section"><div class="shell"><div class="office-map"><div id="office-map-canvas" class="office-map-canvas" role="region" aria-label="Map showing the IEC office in Jeedimetla, Hyderabad" tabindex="0"><div class="map-loading"><span aria-hidden="true"></span> Loading map…</div></div></div></div></section>`;
}


function notFound() {
  return pageHero('404', 'This circuit doesn’t go anywhere.', 'The page you requested could not be found.') + `<section class="section"><div class="shell"><a class="button button-primary" href="#/">Return home</a></div></section>`;
}

function footer() {
  const copy = finalContent.home[8];
  const quickRoutes = ['#/','#/about','#/products','#/industries','#/clients','#/contact'];
  const productRoutes = [products[0],products[1],products[2],products[3],products[4],products[7]];
  return `<div class="shell"><div class="footer-grid"><div class="footer-brand"><img src="${assetUrl('iec-logo.webp')}" alt="IEC" width="106" height="70"><h3>${escapeHTML(copy['Company Name'])}</h3><p>${escapeHTML(copy.Tagline)}</p><p>${escapeHTML(copy['Company Description'])}</p></div>
  <div class="footer-nav"><div><h3>Quick Links</h3>${copy['Quick Links'].map((label,index)=>`<a href="${quickRoutes[index]}">${escapeHTML(label)}</a>`).join('')}</div>
  <div><h3>Our Products</h3>${copy['Our Products'].map((label,index)=>`<a href="#/products/${productRoutes[index].slug}">${escapeHTML(label)}</a>`).join('')}</div>
  <div><h3>Industries</h3>${industryLinks.map(([label,route])=>`<a href="${route}">${escapeHTML(label)}</a>`).join('')}</div>
  <div><h3>Contact Information</h3><a href="${company.location}" target="_blank" rel="noreferrer">${escapeHTML(copy.Address)}</a><a href="tel:${company.phone}">Phone / WhatsApp: ${escapeHTML(copy['Phone / WhatsApp'])}</a><a href="tel:${company.additionalPhone}">Additional Phone: ${escapeHTML(copy['Additional Phone'])}</a><a href="tel:${company.landline}">Landline: ${escapeHTML(copy.Landline)}</a></div></div></div>
  <div class="footer-bottom"><span>${escapeHTML(copy.Copyright)}</span></div></div>`;
}
function menuMarkup() {
  const group = (title, links) => `<details class="mobile-group"><summary>${title}</summary><div class="mobile-subnav">${links.map(l => `<a href="${l[1]}">${escapeHTML(l[0])}</a>`).join('')}</div></details>`;
  const cta = finalContent.home[7];
  return `${group('About Us', aboutLinks)}${group('Industries', industryLinks)}${group('Our Products', productLinks)}<a href="#/clients">Our Clients <span aria-hidden="true">↗</span></a><a href="#/contact">Contact Us <span aria-hidden="true">↗</span></a><div class="mobile-contact"><strong>${escapeHTML(cta.title)}</strong><div class="button-row"><a class="button button-primary" href="#/contact">${escapeHTML(cta.cta)}</a><a class="button button-secondary" href="tel:${company.phone}">${escapeHTML(cta.secondary)}</a></div></div>`;
}
function megaMarkup(key) {
  const groups = { about: aboutLinks, industries: industryLinks, products: productLinks };
  const links = groups[key];
  if (!links) return '';
  return `<div class="mega-inner"><div class="mega-links">${links.map(l=>`<a class="mega-link" href="${l[1]}"><b>${escapeHTML(l[0])}</b><span aria-hidden="true">↗</span></a>`).join('')}</div></div>`;
}
function render() {
  const path = currentRouteParts();
  let html;
  if (!path.length) html = homePage();
  else if (path[0] === 'about') html = aboutPage(path[1] || 'company');
  else if (path[0] === 'products') html = productsPage(path[1]);
  else if (path[0] === 'industries') html = industriesPage(path[1]);
  else if (path[0] === 'clients') html = clientsPage();
  else if (path[0] === 'contact') html = contactPage();
  else html = notFound();

  document.querySelector('#main-content').innerHTML = html;
  document.querySelector('#site-footer').innerHTML = footer();
  document.querySelector('#mobile-menu').innerHTML = menuMarkup();
  applyCleanRoutes();
  document.title = `${document.querySelector('h1')?.textContent || 'IEC'} | Industrial Electricals & Controls`;
  const description = document.querySelector('.page-hero p, .hero-copy');
  if (description) document.querySelector('meta[name="description"]').content = description.textContent;
  bindPageEvents();
}

let leafletPromise;

function loadLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (leafletPromise) return leafletPromise;

  const stylesheetPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('#leaflet-styles');
    if (existing) {
      if (existing.sheet) resolve();
      else {
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', reject, { once: true });
      }
      return;
    }
    const stylesheet = document.createElement('link');
    stylesheet.id = 'leaflet-styles';
    stylesheet.rel = 'stylesheet';
    stylesheet.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    stylesheet.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
    stylesheet.crossOrigin = 'anonymous';
    stylesheet.addEventListener('load', resolve, { once: true });
    stylesheet.addEventListener('error', reject, { once: true });
    document.head.appendChild(stylesheet);
  });

  const scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('#leaflet-script');
    if (existing) {
      if (window.L) resolve();
      else {
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', reject, { once: true });
      }
      return;
    }
    const script = document.createElement('script');
    script.id = 'leaflet-script';
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
    script.crossOrigin = 'anonymous';
    script.addEventListener('load', resolve, { once: true });
    script.addEventListener('error', reject, { once: true });
    document.head.appendChild(script);
  });

  leafletPromise = Promise.all([stylesheetPromise, scriptPromise]).then(() => window.L);
  return leafletPromise;
}

async function initProjectMap() {
  const mapElement = document.querySelector('#project-map');
  if (!mapElement || mapElement.dataset.ready === 'true') return;
  mapElement.dataset.ready = 'true';

  try {
    const L = await loadLeaflet();
    mapElement.innerHTML = '';

    const map = L.map(mapElement, {
      zoomControl: false,
      minZoom: 2,
      maxZoom: 18,
      scrollWheelZoom: true,
      wheelDebounceTime: 40,
      wheelPxPerZoomLevel: 90,
      touchZoom: true,
      doubleClickZoom: true,
      keyboard: true,
      worldCopyJump: true
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>'
    }).addTo(map);

    const markerLayer = L.layerGroup().addTo(map);
    const filterButtons = document.querySelectorAll('[data-map-filter]');

    const drawProjects = filter => {
      markerLayer.clearLayers();
      const visibleProjects = filter === 'all' ? projectLocations : projectLocations.filter(project => project.region === filter);
      const bounds = L.latLngBounds();
      const locationGroups = new Map();

      visibleProjects.forEach(project => {
        const key = `${project.region}:${project.coordinates.map(value => value.toFixed(3)).join(',')}`;
        if (!locationGroups.has(key)) locationGroups.set(key, []);
        locationGroups.get(key).push(project);
      });

      locationGroups.forEach(projectsAtLocation => {
        const project = projectsAtLocation[0];
        const popupContent = projectsAtLocation.map(item => `<div class="project-map-popup__entry"><strong>${escapeHTML(item.name)}</strong><p>${escapeHTML(item.location)}</p><a href="${escapeHTML(item.mapUrl)}" target="_blank" rel="noopener noreferrer">Open map location</a></div>`).join('');
        const icon = L.divIcon({
          className: 'project-map-pin',
          html: `<span class="project-map-pin__pulse ${project.region}" aria-hidden="true"></span><span class="project-map-pin__dot ${project.region}" aria-hidden="true"></span>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          popupAnchor: [0, -15]
        });
        L.marker(project.coordinates, { icon, title: projectsAtLocation.map(item => item.name).join(', ') })
          .bindPopup(`<div class="project-map-popup"><span>${project.region === 'india' ? 'India' : 'International'}</span>${popupContent}</div>`, { closeButton: false, maxWidth: 280 })
          .addTo(markerLayer);
        bounds.extend(project.coordinates);
      });

      if (bounds.isValid()) {
        map.fitBounds(bounds, {
          padding: window.innerWidth < 700 ? [28, 28] : [48, 48],
          maxZoom: filter === 'india' ? 5 : filter === 'international' ? 4 : 3
        });
      }
    };

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        filterButtons.forEach(item => {
          const selected = item === button;
          item.classList.toggle('active', selected);
          item.setAttribute('aria-pressed', String(selected));
        });
        drawProjects(button.dataset.mapFilter);
      });
    });

    drawProjects('all');
    window.setTimeout(() => map.invalidateSize({ pan: false }), 120);
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => map.invalidateSize({ pan: false })).observe(mapElement);
    }
  } catch (error) {
    mapElement.dataset.ready = 'false';
    mapElement.innerHTML = `<div class="map-fallback"><strong>The interactive map could not load.</strong><span>Please check your internet connection and reload to view the project locations.</span></div>`;
  }
}

async function initOfficeMap() {
  const mapElement = document.querySelector('#office-map-canvas');
  if (!mapElement || mapElement.dataset.ready === 'true') return;
  mapElement.dataset.ready = 'true';

  try {
    const L = await loadLeaflet();
    mapElement.innerHTML = '';

    const map = L.map(mapElement, {
      zoomControl: false,
      minZoom: 12,
      maxZoom: 19,
      scrollWheelZoom: false,
      touchZoom: true,
      doubleClickZoom: true,
      keyboard: true
    }).setView(company.coordinates, 15.5);

    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>'
    }).addTo(map);

    const officeIcon = L.divIcon({
      className: 'office-map-icon',
      html: '<span class="office-map-pin" aria-hidden="true"><i></i></span>',
      iconSize: [42, 50],
      iconAnchor: [8, 46],
      popupAnchor: [0, -45]
    });
    L.marker(company.coordinates, {
      icon: officeIcon,
      title: 'Industrial Electricals & Controls',
      alt: 'IEC office location'
    }).addTo(map).bindPopup(
      `<div class="office-map-popup"><strong>Industrial Electricals &amp; Controls</strong><span>${escapeHTML(company.address)}</span></div>`,
      { closeButton: false, maxWidth: 280 }
    );

    window.setTimeout(() => map.invalidateSize({ pan: false }), 120);
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => map.invalidateSize({ pan: false })).observe(mapElement);
    }
  } catch (error) {
    mapElement.dataset.ready = 'false';
    mapElement.innerHTML = `<div class="map-fallback"><strong>Map unavailable.</strong><span>${escapeHTML(company.address)}</span><a href="${company.location}" target="_blank" rel="noreferrer">Open in Maps</a></div>`;
  }
}

function bindPageEvents() {
  initProjectMap();
  initOfficeMap();
  const form = document.querySelector('#contact-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = `IEC enquiry — ${data.get('interest')}`;
    const body = [`Name: ${data.get('name')}`, `Company: ${data.get('company') || '—'}`, `Email: ${data.get('email')}`, `Phone: ${data.get('phone') || '—'}`, `Requirement: ${data.get('interest')}`, '', data.get('message')].join('\n');
    showToast(company.email ? 'Opening your email app…' : 'Opening WhatsApp — review your brief before sending.');
    window.location.href = company.email
      ? `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      : `${company.whatsapp}?text=${encodeURIComponent(subject + '\n\n' + body)}`;
  });
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
}

const toggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const main = document.querySelector('#main-content');
const siteFooter = document.querySelector('#site-footer');
const whatsappFab = document.querySelector('.whatsapp-fab');
const desktopMedia = window.matchMedia('(min-width: 1180px)');

function setMobileMenu(open, restoreFocus = false) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.classList.toggle('open', open);
  mobileMenu.setAttribute('aria-hidden', String(!open));
  mobileMenu.inert = !open;
  document.body.classList.toggle('menu-open', open);
  [main, siteFooter, whatsappFab].forEach(element => { element.inert = open; });
  if (open) closeMega();
  if (restoreFocus) toggle.focus();
}
toggle.addEventListener('click', () => setMobileMenu(toggle.getAttribute('aria-expanded') !== 'true'));
mobileMenu.addEventListener('click', event => {
  if (event.target.closest('a')) setMobileMenu(false);
});
desktopMedia.addEventListener('change', () => {
  setMobileMenu(false);
  closeMega();
});

const mega = document.querySelector('#mega-menu');
const navButtons = [...document.querySelectorAll('.desktop-nav button[data-menu]')];
let activeMegaButton;
function closeMega(restoreFocus = false) {
  mega.classList.remove('open');
  mega.setAttribute('aria-hidden', 'true');
  mega.dataset.menu = '';
  navButtons.forEach(item => item.setAttribute('aria-expanded', 'false'));
  if (restoreFocus) activeMegaButton?.focus();
}
navButtons.forEach(button => {
  button.setAttribute('aria-controls', 'mega-menu');
  button.addEventListener('click', () => {
    const wasOpen = mega.classList.contains('open') && mega.dataset.menu === button.dataset.menu;
    activeMegaButton = button;
    mega.innerHTML = wasOpen ? '' : megaMarkup(button.dataset.menu);
    if (!wasOpen) {
      mega.querySelector('.mega-inner').insertAdjacentHTML('beforeend', '<button class="mega-close" type="button" aria-label="Close navigation menu">×</button>');
      mega.querySelector('.mega-close').addEventListener('click', () => closeMega(true));
      applyCleanRoutes(mega);
    }
    mega.dataset.menu = wasOpen ? '' : button.dataset.menu;
    mega.classList.toggle('open', !wasOpen);
    mega.setAttribute('aria-hidden', String(wasOpen));
    navButtons.forEach(item => item.setAttribute('aria-expanded', String(!wasOpen && item === button)));
  });
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMega();
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.site-header')) closeMega();
});
mega.addEventListener('click', event => {
  if (event.target === mega) closeMega(true);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMega(true);
    if (mobileMenu.classList.contains('open')) setMobileMenu(false, true);
  }
  if (event.key !== 'Tab' || !mobileMenu.classList.contains('open')) return;
  const focusable = [toggle, ...mobileMenu.querySelectorAll('a, summary, button')].filter(el => el.getClientRects().length);
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});

render();
setMobileMenu(false);
