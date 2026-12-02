
const IMG = {
  hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85',
  lobby: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=85',
  pool: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85',
  standard: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=85',
  deluxe: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1100&q=85',
  suite: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1100&q=85',
  lounge: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1100&q=85'
};

const ROOMS = [
  {
    id: 'standard', name: "The L'Évasion à Deux", price: 6500, capacity: 3,
    description: "AExperience comfort and relaxation in our Standard Room, thoughtfully designed to provide a peaceful escape from everyday life. Featuring cozy interiors, essential amenities, and personalized guest assistance, this room offers everything you need for a comfortable and worry-free stay.",
    image: IMG.standard,
    images: [
      'images/couple-living.jpg',
      'images/couple-bathroom.jpg'
    ],
    amenities: [
      'Queen-size bed with optional extra bed',
      'Comfortable seating area',
      'Smart LED television',
      'Complimentary high-speed Wi-Fi',
      'Air conditioning with temperature control',
      'Air conditioning with temperature control',
      'Complimentary toiletries and bath essentials',
      'Coffee and tea-making facilities',
      'Daily housekeeping',
      'Personalized VIP guest assistance',
    ]
  },
  {
    id: 'deluxe', name: "La Suite Familiale", price: 9500, capacity: 5,
    description: "Indulge in a more luxurious escape with our Deluxe Room, featuring elegant interiors, spacious accommodations, and premium amenities. Designed for guests seeking extra comfort and relaxation, this room offers a perfect balance of sophistication and convenience. Enjoy personalized VIP-level hospitality while our dedicated staff ensures a memorable and stress-free stay.",
    image: IMG.deluxe,
    images: [
      'images/family-living.jpg',
      'images/family-bathroom.jpg'
    ],
    amenities: [
      'King-size bed and comfortable sofa bed',
      'Spacious living and seating area',
      'Smart LED television with entertainment access',
      'Complimentary high-speed Wi-Fi',
      'Air conditioning with temperature control',
      'Private bathroom with rainfall shower',
      'Premium toiletries and bath essentials',
      'Coffee and tea station',
      'Mini refrigerator and minibar',
      'Daily housekeeping',
      'Personalized VIP guest assistance',
    ],
  },
  {
    id: "suite", name: "L'Évasion entre Amis", price: 12500, capacity: 7,
    description: "Escape the demands of everyday life and experience the comfort of The Suite. Designed with elegant interiors, spacious living areas, and premium amenities, our Suite offers the perfect place to relax and recharge. Enjoy personalized VIP-level service while our dedicated staff takes care of every detail, allowing you to focus on what truly matters—your comfort and relaxation.",
    image: IMG.suite,
    images: [
      'images/friends-bathroom.jpg',
      'images/friends-balcony.jpg'
    ],
    amenities: [
      'King-size bed and comfortable sofa bed',
      'Spacious private living and sitting area',
      'Private balcony with scenic views',
      'Smart LED television with entertainment access',
      'Air conditioning with temperature control',
      'Jacuzzi-style bathtub and rainfall shower',
      'Premium toiletries and luxury bath essentials',
      'Walk-in closet and spacious wardrobe',
      'Coffee machine and complimentary refreshments',
      'Mini refrigerator and minibar',
      'Daily housekeeping and in-room dining',
      '24-hour personalized VIP guest assistance'
    ]
  }
];

const money = amount => '₱' + amount.toLocaleString('en-PH');
const $ = selector => document.querySelector(selector);

// Shared header and footer, inserted on every page.
function buildLayout() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const links = [
    ['index.html', 'Home'], ['rooms.html', 'Rooms'], ['gallery.html', 'Explore'],
    ['policies.html', 'Policies & FAQ'], ['contact.html', 'Contact']
  ];
  const nav = links.map(([href, label]) => {
    const active = path === href || (path === 'room.html' && href === 'rooms.html');
    return `<a href="${href}" ${active ? 'aria-current="page"' : ''}>${label}</a>`;
  }).join('');

  const header = $('#site-header');
  if (header) {
    header.innerHTML = `
      <header class="site-header">
        <div class="container nav-wrap">
          <a href="index.html" class="brand" aria-label=" home">Château de Lumière<small>BOUTIQUE HOTEL</small></a>
          <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="primary-nav" aria-expanded="false">☰ Menu</button>
          <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">${nav}</nav>
          <a href="booking.html" class="button nav-cta">CHECK RATES</a>
        </div>
      </header>`;
    const toggle = $('.menu-toggle');
    toggle.addEventListener('click', () => {
      const isOpen = $('#primary-nav').classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.textContent = isOpen ? '✕ Close' : '☰ Menu';
    });
  }

  const footer = $('#site-footer');
  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div><a class="brand" href="index.html">Château de Lumière<small>BOUTIQUE HOTEL</small></a>
            <p style="margin-top:20px; max-width:310px">A thoughtful stay in the heart of the city.</p></div>
          <div><h3>Discover</h3><a href="rooms.html">Our Rooms</a><a href="gallery.html">Gallery & Location</a><a href="booking.html">Room Rates</a><a href="policies.html">Policies & FAQ</a></div>
          <div><h3>Get in Touch</h3><p>Makati, Metro Manila</p><a href="mailto:lestersanchez156@gmail.com">lestersanchez156@gmail.com</a><a href="contact.html">Send a message</a></div>
        </div>
        <div class="container footer-bottom">© <span id="year"></span> Château de Lumière. Timeless elegance, exceptional hospitality.</div>
      </footer>`;
    $('#year').textContent = new Date().getFullYear();
  }
}

function roomCard(room) {
  return `<article class="room-card">
    <a href="room.html?type=${room.id}" aria-label="See details for ${room.name}"><img src="${room.image}" alt="${room.name} room" loading="lazy"></a>
    <div class="room-card-body"><h3>${room.name}</h3><p>${room.description}</p>
      <div class="room-card-meta"><span>Up to ${room.capacity} guests</span><strong>From ${money(room.price)} / night</strong></div>
      <a class="text-link" href="room.html?type=${room.id}">Explore this room →</a>
    </div>
  </article>`;
}

function buildRooms() {
  const featured = $('#featured-rooms');
  if (featured) featured.innerHTML = ROOMS.map(roomCard).join('');
  const list = $('#room-list');
  if (list) list.innerHTML = ROOMS.map(roomCard).join('');
  const detail = $('#room-detail');
  if (!detail) return;
  const type = new URLSearchParams(window.location.search).get('type');
  const room = ROOMS.find(r => r.id === type) || ROOMS[0];
  document.title = `${room.name} | Château de Lumière`;
  $('#room-name').textContent = room.name;
  detail.innerHTML = `
    <div class="room-gallery">
    <img src="${room.image}" alt="Photo of ${room.name}">
    ${(room.images || []).map(img => `
        <img src="${img}" alt="${room.name}">
    `).join('')}
    </div>
    <div><span class="pill">ACCOMMODATES ${room.capacity} GUESTS</span>
      <h2>A little more about ${room.name}</h2><p class="lead">${room.description}</p>
      <h3>Amenities</h3><ul class="room-features">${room.amenities.map(item => `<li>${item}</li>`).join('')}</ul>
      <p class="price-standout">${money(room.price)} <small style="font-size:.85rem; font-weight:normal">per night</small></p>
      <a class="button" href="booking.html?room=${room.id}">CHECK THIS ROOM'S RATE</a>
    </div>`;
}

// Photo slider. The interval moves to the next slide every 5 qseconds.
function buildHero() {
  const photo = $('#hero-photo');
  if (!photo) return;
  const slides = [
    { image: IMG.hotel, eyebrow: 'WELCOME TO Château de Lumière', title: "Escape the Ordinary.", subtitle: 'Discover a sanctuary of comfort, elegance, and exceptional hospitality at Château de Lumière.' },
    { image: IMG.lobby, eyebrow: 'MORE THAN A ROOM', title: 'Make yourself at home.', subtitle: 'An inviting place to settle in, explore, and stay a little longer.' },
    { image: IMG.pool, eyebrow: 'TAKE YOUR TIME', title: 'Your next city escape.', subtitle: 'Comfortable rooms and memorable stays, right where you want to be.' }
  ];
  let slideIndex = 0;
  const showSlide = () => {
    const slide = slides[slideIndex];
    photo.style.backgroundImage = `url("${slide.image}")`;
    $('#hero-eyebrow').textContent = slide.eyebrow;
    $('#hero-title').textContent = slide.title;
    $('#hero-subtitle').textContent = slide.subtitle;
    $('#hero-counter').textContent = `${String(slideIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  };
  const move = direction => { slideIndex = (slideIndex + direction + slides.length) % slides.length; showSlide(); };
  $('#previous-slide').addEventListener('click', () => move(-1));
  $('#next-slide').addEventListener('click', () => move(1));
  showSlide();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.setInterval(() => { if (!document.hidden) move(1); }, 5500);
  }
}

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
function datePlus(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return formatLocalDate(date);
}
// Use UTC calendar dates so daylight-saving changes do not affect the number of nights.
function calendarDaysBetween(start, end) {
  const utcDay = value => {
    const [year, month, day] = value.split('-').map(Number);
    return Date.UTC(year, month - 1, day);
  };
  return Math.round((utcDay(end) - utcDay(start)) / 86400000);
}

function setupHomeSearch() {
  const form = $('#quick-search');
  if (!form) return;
  const checkin = $('#quick-checkin');
  const checkout = $('#quick-checkout');
  checkin.min = datePlus(0);
  checkin.value = datePlus(1);
  checkout.min = datePlus(2);
  checkout.value = datePlus(2);
  checkin.addEventListener('change', () => {
    checkout.min = checkin.value;
    if (checkout.value <= checkin.value) {
      const next = new Date(checkin.value + 'T12:00:00');
      next.setDate(next.getDate() + 1);
      checkout.value = formatLocalDate(next);
    }
  });
  form.addEventListener('submit', e => {
    if (!checkin.value || !checkout.value || calendarDaysBetween(checkin.value, checkout.value) <= 0) {
      e.preventDefault();
      alert('Please choose a check-out date after your check-in date.');
    }
  });
}

// Calculator: total = (base nightly rate + extra guest nightly charge) x nights.
// First two guests are included; each additional guest costs a sample PHP 500 per night.


function setupCalculator() {
    const form = $('#rate-form');
    if (!form) return;

    const roomSelect = $('#book-room');
    const checkin = $('#book-checkin');
    const checkout = $('#book-checkout');
    const guests = $('#book-guests');
    const params = new URLSearchParams(window.location.search);

    roomSelect.innerHTML = ROOMS.map(room =>
        `<option value="${room.id}">${room.name} — ${money(room.price)}/night</option>`
    ).join('');

    if (ROOMS.some(room => room.id === params.get('room'))) {
        roomSelect.value = params.get('room');
    }

    const isDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '') && !Number.isNaN(Date.parse(v));

    checkin.min = datePlus(0);
    checkin.value = isDate(params.get('checkin')) ? params.get('checkin') : datePlus(1);
    checkout.value = isDate(params.get('checkout')) ? params.get('checkout') : datePlus(2);

    const counters = {
        adults: [1, 12],
        children: [0, 8],
        rooms: [1, 6]
    };

    const initialGuests = Math.min(20, Math.max(1,
        parseInt(params.get('guests')) || 2));

    $('#book-adults').textContent = Math.min(12, initialGuests);
    $('#book-children').textContent = Math.max(0, initialGuests - 12);
    $('#book-rooms').textContent = Math.min(6, Math.max(1,
        parseInt(params.get('rooms')) || 1));

    Object.keys(counters).forEach(type => {
        const display = $('#book-' + type);
        const minus = $('#book-' + type + '-minus');
        const plus = $('#book-' + type + '-plus');

        function update(amount) {
            let count = Number(display.textContent) + amount;

            if (count < counters[type][0] || count > counters[type][1]) {
                return;
            }

            display.textContent = count;
            calculate();
        }

        minus.addEventListener('click', () => update(-1));
        plus.addEventListener('click', () => update(1));
    });

    function calculate() {
        const room = ROOMS.find(r => r.id === roomSelect.value) || ROOMS[0];

        const adults = Number($('#book-adults').textContent);
        const children = Number($('#book-children').textContent);
        const rooms = Number($('#book-rooms').textContent);
        const guestCount = adults + children;

        guests.value = guestCount;

        const nights = checkin.value && checkout.value
            ? calendarDaysBetween(checkin.value, checkout.value) : 0;

        const error = $('#rate-error');
        error.textContent = '';

        $('#bill-room').textContent = room.name;
        $('#bill-nights').textContent = nights > 0 ? nights : '—';
        $('#bill-guests').textContent = guestCount;
        $('#bill-adults').textContent = adults;
        $('#bill-children').textContent = children;
        $('#bill-rooms').textContent = rooms;

        if (!Number.isFinite(nights) || nights <= 0 || checkin.value < datePlus(0)) {
            error.textContent = 'Please choose valid check-in and check-out dates.';
        } else if (guestCount > room.capacity * rooms) {
            error.textContent = `Maximum capacity is ${room.capacity * rooms} guests for ${rooms} room(s).`;
        }

        const good = !error.textContent;
        const roomCost = room.price * nights * rooms;
        const extraCost = Math.max(0, guestCount - (2 * rooms)) * 500 * nights;

        $('#bill-base').textContent = good ? money(roomCost) : '—';
        $('#bill-extra').textContent = good ? money(extraCost) : '—';
        $('#bill-total').textContent = good ? money(roomCost + extraCost) : '—';
    }

    [roomSelect, checkin, checkout].forEach(el =>
        el.addEventListener('change', calculate)
    );

    form.addEventListener('submit', e => {
        e.preventDefault();
        calculate();
    });

    calculate();
}

function buildGallery() {
  const gallery = $('#gallery-grid');
  if (!gallery) return;
  const photos = [
    [IMG.lobby, 'Welcoming hotel lobby'], [IMG.hotel, 'Hotel building and pool'],
    [IMG.standard, 'Standard room'], [IMG.deluxe, 'Deluxe room'],
    [IMG.suite, 'Suite room'], [IMG.pool, 'Outdoor pool'], [IMG.lounge, 'Relaxing lounge space']
  ];
  gallery.innerHTML = photos.map(([src, alt]) => `<img src="${src}" alt="${alt}" loading="lazy">`).join('');
}

function setupContact() {
  const form = $('#contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const name = $('#contact-name').value.trim();
    const email = $('#contact-email').value.trim();
    const message = $('#contact-message').value.trim();
    const subject = encodeURIComponent(`Website inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    $('#contact-note').textContent = 'Your email app should open with a draft. No message is saved or sent by this demo website.';
    window.location.href = `mailto:lestersanchez156@?subject=${subject}&body=${body}`;
  });
}

buildLayout();
buildRooms();
buildHero();
setupHomeSearch();
setupCalculator();
buildGallery();
setupContact();
const guestCounts = {
  adults: 2,
  children: 0,
  rooms: 1
};

const guestLimits = {
  adults: [1, 12],
  children: [0, 8],
  rooms: [1, 6]
};

const guestButton = document.getElementById("guestButton");
const guestDropdown = document.getElementById("guestDropdown");

if (guestButton && guestDropdown) {
    guestButton.addEventListener("click", function () {
        const isOpen = guestDropdown.classList.toggle("active");
        guestButton.setAttribute("aria-expanded", isOpen);
    });
}

function changeCount(type, amount) {
  let newValue = guestCounts[type] + amount;

  if (newValue < guestLimits[type][0] ||
    newValue > guestLimits[type][1]) {
    return;
  }

  guestCounts[type] = newValue;

  guestDropdown.querySelector("#" + type).textContent = newValue;

  updateGuests();
}

function updateGuests() {
  let totalGuests = guestCounts.adults + guestCounts.children;
  let totalRooms = guestCounts.rooms;

  document.getElementById("guestSummary").textContent =
    `${totalGuests} ${totalGuests === 1 ? "Guest" : "Guests"}, ` +
    `${totalRooms} ${totalRooms === 1 ? "Room" : "Rooms"}`;

  document.getElementById("guests").value = totalGuests;
  document.getElementById("roomCount").value = totalRooms;
}
function closeGuests() {
    if (guestDropdown && guestButton) {
        guestDropdown.classList.remove("active");
        guestButton.setAttribute("aria-expanded", "false");
    }
}

document.addEventListener("click", function (event) {
  if (!event.target.closest(".guest-selector")) {
    closeGuests();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeGuests();
  }
});