const byId = id => document.getElementById(id);
const arrival = byId('arrival');
const departure = byId('departure');
const guests = byId('guests');
const contact = byId('contact');
const payment = byId('payment');
const rates = {
  sea: { name: 'Ocean Deluxe', nightly: 10395000 },
  garden: { name: 'Garden Superior', nightly: 8186000 }
};
const holidayMeals = [
  { date: '2026-12-24', label: 'Tiệc Giáng sinh', price: 2480000 },
  { date: '2026-12-31', label: 'Tiệc giao thừa', price: 6085000 }
];
const currency = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });
const dayMs = 86400000;
let selectedRoom;

function quote(room) {
  const nights = (departure.valueAsNumber - arrival.valueAsNumber) / dayMs;
  if (!Number.isInteger(nights) || nights < 1 || arrival.value < arrival.min ||
      arrival.value < '2026-01-01' || departure.value > '2027-01-01') return null;
  const people = Number(guests.value);
  const items = [[currency.format(room.nightly) + ' × ' + nights + ' đêm', room.nightly * nights]];
  if (people === 3) items.push(['Khách thứ ba · ' + nights + ' đêm', 1445000 * nights]);
  for (const meal of holidayMeals) {
    if (arrival.value <= meal.date && meal.date < departure.value) {
      items.push([meal.label + ' · ' + people + ' khách', people * meal.price]);
    }
  }
  return { items, total: items.reduce((sum, item) => sum + item[1], 0) };
}

function updateSearch() {
  departure.min = arrival.value ? new Date(arrival.valueAsNumber + dayMs).toISOString().slice(0,10) : arrival.min;
  if (arrival.value && departure.value && departure.value < departure.min) departure.value = departure.min;
  const nights = (departure.valueAsNumber - arrival.valueAsNumber) / dayMs;
  byId('length').textContent = nights > 0 ? nights + ' đêm · 1 phòng' : 'Chọn ngày nhận và trả phòng.';
  if (selectedRoom) return;
  for (const [key, room] of Object.entries(rates)) {
    const price = quote(room);
    byId(key + '-rate').textContent = currency.format(room.nightly) + ' / đêm';
    byId(key + '-total').textContent = price ? 'Tổng dự kiến · ' + currency.format(price.total) : 'Cần xác nhận giá · Vui lòng chỉnh ngày ở trên.';
    document.querySelector('[data-room="' + key + '"]').disabled = !price;
  }
}

function renderSummary() {
  const room = rates[selectedRoom];
  const price = quote(room);
  const summary = byId('summary');
  const formatDate = input => input.valueAsDate.toLocaleDateString('vi-VN', {timeZone: 'UTC'});
  summary.replaceChildren();
  const rows = [
    [room.name, guests.value + ' người lớn'],
    ['Thời gian', formatDate(arrival) + ' – ' + formatDate(departure)],
    ...(price?.items ?? []).map(([label, value]) => [label, currency.format(value)]),
    ['Tổng dự kiến', price ? currency.format(price.total) : 'Cần xác nhận giá']
  ];
  for (const [label, value] of rows) {
    const row = document.createElement('p');
    const amount = document.createElement('strong');
    amount.textContent = value;
    row.append(label, amount);
    summary.append(row);
  }
  summary.lastChild.className = 'total';
  const method = payment.querySelector(':checked');
  if (!payment.hidden && method) {
    const line = document.createElement('p');
    line.textContent = 'Thanh toán · ' + method.value;
    summary.append(line);
  }
}

function showContact() {
  contact.hidden = false;
  payment.hidden = true;
  renderSummary();
  contact.querySelector('h2').focus();
}

const today = new Date();
arrival.min = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');
arrival.value = arrival.min;
departure.valueAsNumber = arrival.valueAsNumber + dayMs;
const params = new URLSearchParams(location.search);
if (params.has('arrival')) arrival.value = params.get('arrival');
if (params.has('departure')) departure.value = params.get('departure');
if (params.has('guests')) guests.value = params.get('guests');

function stayParams() {
  return new URLSearchParams({ arrival: arrival.value, departure: departure.value, guests: guests.value });
}

function initListing() {
  if (params.has('invalid')) {
    byId('search-notice').hidden = false;
    arrival.focus();
  }
  updateSearch();
  byId('search').addEventListener('input', updateSearch);
  byId('search').onsubmit = event => {
    event.preventDefault();
    updateSearch();
    byId('rooms-title').focus();
  };
  for (const button of document.querySelectorAll('[data-room]')) {
    button.onclick = () => {
      const stay = stayParams();
      history.replaceState(null, '', '?' + stay + '#rooms');
      stay.set('room', button.dataset.room);
      location.assign('booking.html?' + stay);
    };
  }
}

function initGallery(key, name) {
  const sea = key === 'sea';
  const collection = sea ? 'GARDEN-DELUXE' : 'GARDEN-SUPERIOR';
  const numbers = sea ? [2, 5, 10, 6] : [1, 2, 3, 7];
  const source = 'https://furamavietnam.com/room-suites/' + (sea ? 'phong-ocean-deluxe/' : 'garden-superior/');
  const photos = [{
    src: 'assets/images/' + key + '.webp',
    caption: 'Ảnh minh họa · ' + (sea ? 'Phòng hướng biển' : 'Phòng hướng vườn'),
    credit: 'Pexels',
    source: sea ? 'https://www.pexels.com/photo/6752175/' : 'https://www.pexels.com/photo/16436921/'
  }, ...numbers.map((number, index) => ({
    src: 'https://furamavietnam.com/wp-content/uploads/2025/01/Furama-Resort-Danang-' + collection + '-' + number + '-1024x683.jpg',
    caption: name + ' · Góc nhìn ' + (index + 1),
    credit: 'Furama Resort Đà Nẵng',
    source
  }))];
  const strip = byId('thumbnails');
  const main = byId('room-image');
  const credit = byId('photo-source');
  function select(index) {
    const photo = photos[index];
    main.src = photo.src;
    main.alt = photo.caption;
    byId('photo-caption').textContent = photo.caption;
    credit.href = photo.source;
    credit.textContent = photo.credit;
    Array.from(strip.children).forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }
  main.onerror = () => {
    if (main.getAttribute('src') === photos[0].src) return;
    select(0);
    byId('photo-caption').textContent = 'Chưa tải được ảnh Furama. Đang hiển thị ảnh minh họa';
  };
  photos.forEach((photo, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Xem ảnh ' + (i + 1) + ' · ' + photo.caption);
    const preview = new Image();
    preview.alt = '';
    preview.src = photo.src;
    preview.onerror = () => button.replaceChildren('Ảnh ' + (i + 1));
    button.append(preview);
    button.onclick = () => select(i);
    strip.append(button);
  });
  select(0);
}

function initDetail() {
  selectedRoom = params.get('room');
  if (!Object.hasOwn(rates, selectedRoom) || !['arrival','departure','guests'].every(key => params.has(key)) ||
      !arrival.value || arrival.value < arrival.min || departure.value <= arrival.value || !guests.value) {
    location.replace('index.html?invalid=1#search');
    return;
  }
  const room = rates[selectedRoom];
  byId('room-title').textContent = room.name;
  document.title = room.name + ' · Biển Mỹ Khê';
  const sea = selectedRoom === 'sea';
  initGallery(selectedRoom, room.name);
  byId('spec').textContent = (sea ? 'Hướng biển · 43,7 m²' : 'Hướng vườn · 40,1 m²') + ' · Ban công riêng 11,3 m²';
  const editor = byId('date-editor');
  const next = byId('continue');
  function refresh() {
    updateSearch();
    renderSummary();
    const back = 'index.html?' + stayParams() + '#rooms';
    byId('edit-room').href = byId('back').href = back;
    next.disabled = !quote(room);
  }
  refresh();
  byId('edit-dates').onclick = () => {
    editor.hidden = false;
    contact.hidden = payment.hidden = next.hidden = true;
    renderSummary();
    arrival.focus();
  };
  byId('search').oninput = updateSearch;
  byId('search').onsubmit = event => {
    event.preventDefault();
    const stay = stayParams();
    stay.set('room', selectedRoom);
    history.replaceState(null, '', '?' + stay);
    next.hidden = false;
    editor.hidden = true;
    refresh();
    (next.disabled ? byId('edit-dates') : next).focus();
  };
  next.onclick = () => {
    next.hidden = true;
    showContact();
  };
  byId('edit-contact').onclick = showContact;
  contact.onsubmit = event => {
    event.preventDefault();
    contact.hidden = true;
    payment.hidden = false;
    renderSummary();
    payment.querySelector('h2').focus();
  };
  payment.onchange = event => {
    byId('selected-method').textContent = 'Đã chọn ' + event.target.value.toLocaleLowerCase('vi');
    renderSummary();
  };
}

if (contact) initDetail();
else initListing();
