const resortNav = document.getElementById('site-nav');
const onDetail = document.body.classList.contains('detail');
const offHome = onDetail || document.body.classList.contains('offer-page');
const destinations = [
  ['about', 'Về chúng tôi'], ['rooms', 'Lưu trú'], ['festive', 'Mùa lễ hội'], ['dining', 'Ẩm thực'], ['events', 'Hội họp & Sự kiện'],
  ['spa', 'Spa'], ['leisure', 'Giải trí'], ['offers', 'Ưu đãi độc quyền'], ['coast', 'Điểm đến']
];
function homeLink(id) {
  return (offHome ? 'index.html' + (onDetail ? '?' + stayParams() : '') : '') + '#' + id;
}
resortNav.innerHTML = `<a class="wordmark" href="${homeLink('about')}">Lumière Resort</a>
  <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="main-nav">Menu</button>
  <nav id="main-nav" aria-label="Điều hướng chính">${destinations.map(([id,label]) => `<a href="${homeLink(id)}">${label}</a>`).join('')}</nav>
  <a class="primary nav-book" href="${homeLink('search')}">Đặt phòng</a>`;
const menu = resortNav.querySelector('.menu-toggle');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); }
menu.onclick = () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
resortNav.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  if (offHome) link.href = homeLink(link.hash.slice(1));
  closeMenu();
});
resortNav.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeMenu(); menu.focus(); }
});

const address = '107-109 Võ Nguyên Giáp, phường Ngũ Hành Sơn, TP Đà Nẵng';
const rail = document.createElement('aside');
rail.className = 'quick-contact';
rail.setAttribute('aria-label', 'Liên hệ nhanh');
rail.innerHTML = `<button type="button" title="Điện thoại" aria-label="Điện thoại" aria-expanded="false" aria-controls="phone-box">☎</button>
  <a title="Bản đồ" aria-label="Xem bản đồ" href="${homeLink('location-map')}">⌖</a>
  <a title="Liên hệ" aria-label="Thông tin liên hệ" href="${homeLink('lien-he')}">✉</a>
  <div id="phone-box" hidden><small>Điện thoại</small><strong>0236 000 0000</strong>
  <button type="button" id="copy-phone">Sao chép số</button><span role="status"></span></div>`;
document.body.append(rail);
const phone = rail.firstElementChild;
const box = document.getElementById('phone-box');
phone.onclick = () => { box.hidden = !box.hidden; phone.setAttribute('aria-expanded', String(!box.hidden)); };
document.getElementById('copy-phone').onclick = async () => {
  try {
    await navigator.clipboard.writeText('0236 000 0000');
    box.querySelector('[role=status]').textContent = 'Đã sao chép';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(box.querySelector('strong'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    box.querySelector('[role=status]').textContent = 'Đã chọn số để sao chép';
  }
};
rail.onkeydown = event => {
  if (event.key === 'Escape' && !box.hidden) { phone.click(); phone.focus(); }
};

const languageLabel = document.createElement('label');
languageLabel.className = 'language-select';
languageLabel.innerHTML = '<span class="visually-hidden">Ngôn ngữ / Language</span><select id="language" aria-label="Ngôn ngữ / Language"><option value="vi">VI</option><option value="en">EN</option></select>';
resortNav.append(languageLabel);

const promo = document.getElementById('promo');
if (promo) {
  let seen = false;
  try { seen = sessionStorage.getItem('lumiere-exclusive-offers') === 'seen'; } catch {}
  promo.hidden = seen;
  function dismissPromo() {
    promo.hidden = true;
    try { sessionStorage.setItem('lumiere-exclusive-offers', 'seen'); } catch {}
  }
  document.getElementById('promo-close').onclick = dismissPromo;
  promo.querySelector('a').onclick = dismissPromo;
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !promo.hidden) dismissPromo();
  });
}
const translations = {
  'Về chúng tôi':'About us', 'Lưu trú':'Stay', 'Mùa lễ hội':'Festive season', 'Ẩm thực':'Dining',
  'Hội họp & Sự kiện':'Meetings & Events', 'Giải trí':'Leisure', 'Ưu đãi độc quyền':'Exclusive offers',
  'Điểm đến':'Destination', 'Đặt phòng':'Book now', 'Ngày nhận phòng':'Check-in', 'Ngày trả phòng':'Check-out',
  'Số khách':'Guests', '1 người lớn':'1 adult', '2 người lớn':'2 adults', '3 người lớn':'3 adults',
  'Tìm phòng →':'Find a room →', 'Chọn phòng':'Choose a room', 'Phòng Ban Công':'Balcony Room',
  'Tặng buffet sáng cho hai khách':'Breakfast for two included', 'Bữa sáng đã bao gồm trong giá mỗi đêm.':'Breakfast is included in your nightly room rate.',
  'Xem chi tiết':'View details', 'Đóng ×':'Close ×', '← Ưu đãi độc quyền':'← Exclusive offers',
  'Bắt đầu ngày mới tại Lumière Resort':'Start your day at Lumière Resort',
  'Quyền lợi':'Benefits', 'Quyền lợi lưu trú':'Stay benefits', 'Điều kiện áp dụng':'Terms & conditions',
  'Cách đặt phòng':'How to book', 'Kỳ nghỉ của bạn':'Your stay', 'Chọn ngày để xem giá phòng và tổng dự kiến.':'Choose your dates to see room rates and the estimated total.',
  'Buffet sáng hằng ngày cho hai khách.':'Daily buffet breakfast for two guests.',
  'Áp dụng cho cả năm hạng phòng.':'Available with all five room categories.',
  'Giá phòng đã bao gồm VAT và 5% phí phục vụ.':'Room rates include VAT and a 5% service charge.',
  'Dành buổi sáng thư thả trước khi khám phá Đà Nẵng. Kỳ nghỉ của hai bạn đã bao gồm buffet sáng trong giá phòng.':'Take a leisurely morning before exploring Da Nang. Your room rate includes buffet breakfast for two.',
  'Áp dụng cho các đêm lưu trú trong năm 2026. Bữa sáng đã bao gồm trong đơn giá, không cần mã ưu đãi. Phụ thu khách thứ ba và phụ thu dịp lễ được hiển thị riêng khi chọn ngày và số khách.':'Valid for stays during 2026. Breakfast is included with no promotion code required. Additional guest and holiday charges appear separately after you select dates and guests.',
  'Chọn ngày nhận, ngày trả và số khách. Chọn hạng phòng phù hợp để xem tổng dự kiến, nhập thông tin và chọn hình thức thanh toán.':'Select your check-in, check-out and number of guests. Choose a room to view the estimated total, enter your details and select a payment method.',
  'Lumière Resort nằm bên biển Mỹ Khê, Đà Nẵng. Bạn có thể chọn phòng nhìn ra vườn, đón gió trên ban công riêng hoặc dành buổi chiều thư giãn tại spa.':'Lumière Resort is by My Khe Beach in Da Nang. Choose a garden view, enjoy a private balcony or spend an afternoon at the spa.',
  'Áp dụng cho các đêm trong năm 2026. Giá gồm buffet sáng, VAT và 5% phí phục vụ. ':'Valid for stays during 2026. Rates include breakfast, VAT and a 5% service charge. ',
  'Thưởng thức các món Á, Âu và Ấn Độ, cùng buffet hải sản và bít tết vào buổi tối.':'Enjoy Asian, European and Indian dishes, with a seafood and steak buffet in the evening.',
  'Nhà hàng phục vụ món Ý truyền thống trong phòng ăn hoặc ngoài trời bên hồ bơi.':'Traditional Italian dining indoors or outdoors by the pool.',
  'Tại La Maison des Sens Spa, giữa khu vườn yên tĩnh, bạn có thể chọn massage truyền thống Việt Nam hoặc massage đá nóng.':'In a quiet garden setting at La Maison des Sens Spa, choose a traditional Vietnamese or hot stone massage.',
  'Dành kỳ nghỉ cuối năm bên biển Đà Nẵng. Chọn ngày lưu trú để xem giá phòng và các khoản phụ thu dịp lễ trong bản tóm tắt đặt phòng.':'Spend the festive season by the sea in Da Nang. Choose your dates to see room rates and holiday charges in your booking summary.',
  'Gửi yêu cầu về số khách, ngày tổ chức và cách sắp xếp không gian để trao đổi về buổi họp, tiệc riêng hoặc sự kiện của bạn.':'Contact us with your guest count, event date and preferred setup to discuss your meeting, private party or event.',
  'Đi dạo trên bãi biển Mỹ Khê, ngắm bình minh hoặc dành thời gian khám phá đường bờ biển Đà Nẵng.':'Walk along My Khe Beach, watch the sunrise or explore the Da Nang coastline.',
  'Chọn ngày nghỉ':'Choose your dates', 'Liên hệ tư vấn':'Contact us', 'Khám phá điểm đến':'Explore the destination',
  'Bờ biển Đà Nẵng':'Da Nang coast', 'Từ bãi cát Mỹ Khê có thể nhìn dọc đường bờ biển về phía bán đảo Sơn Trà. Hai góc nhìn bên dưới cho thấy dải cát từ trên cao và đường chân trời thành phố sát biển.':'From My Khe Beach, look along the coast towards Son Tra Peninsula. These views show the sandy coastline and the city skyline by the sea.',
  'Khám phá phòng':'Explore rooms', 'Bản đồ khu vực':'Area map', 'Mở trên Google Maps ↗':'Open in Google Maps ↗',
  'Thanh toán':'Payment', 'Không hỗ trợ thanh toán':'Payment demonstration', 'Liên hệ':'Contact',
  'Điện thoại · 0236 000 0000':'Phone · 0236 000 0000',
  'Điện thoại':'Phone', 'Sao chép số':'Copy number', 'Đã sao chép':'Copied',
  '← Danh sách phòng':'← All rooms', 'Sửa kỳ nghỉ':'Edit stay', 'Đổi phòng':'Change room',
  'Tiếp tục đặt phòng →':'Continue booking →', 'Cập nhật kỳ nghỉ':'Update stay',
  'Thông tin khách':'Guest details', 'Họ và tên':'Full name', 'Số điện thoại':'Phone number',
  'Yêu cầu đặc biệt (tùy chọn)':'Special requests (optional)', 'Chọn hình thức thanh toán →':'Select payment method →',
  'Hình thức thanh toán':'Payment method', 'Chọn một phương thức':'Choose a payment method',
  'Thẻ ngân hàng':'Bank card', 'Chuyển khoản':'Bank transfer', 'Thanh toán tại khách sạn':'Pay at the hotel',
  'Sửa thông tin khách':'Edit guest details',
  'Đây là mô phỏng đặt phòng. Lựa chọn của bạn chỉ hiển thị trong phiên này.':'This is a booking demonstration. Your selection is shown for this session.',
  'Buffet sáng hằng ngày cho hai khách. Đơn giá đã gồm VAT và 5% phí phục vụ.':'Daily buffet breakfast for two. Rates include VAT and a 5% service charge.',
  'Nhận phòng từ 14:00 · Trả phòng trước 11:00':'Check-in from 14:00 · Check-out before 11:00'
};
Object.assign(translations, {
  "LƯU TRÚ": "ACCOMMODATION",
  "PHÒNG & PHÒNG SUITES": "ROOMS & SUITES",
  "BIỆT THỰ LUMIÈRE": "LUMIÈRE VILLAS",
  "ƯU ĐÃI ĐỘC QUYỀN": "EXCLUSIVE OFFERS",
  "Đặt phòng trực tiếp trên website của chúng tôi để nhận thêm nhiều ưu đãi như phiếu ăn uống, phiếu dịch vụ Spa và hỗ trợ trả phòng trễ (tùy vào tình trạng phòng).": "Book directly on our website for additional benefits including dining vouchers, spa vouchers and late check-out, subject to availability.",
  "Các ưu đãi độc quyền giúp bạn nhận được mức giá tốt nhất cùng nhiều quyền lợi bổ sung, mang đến kỳ nghỉ đáng nhớ tại Lumière Resort Danang. Đừng bỏ lỡ những ưu đãi đặc biệt này - đặt phòng ngay hôm nay!": "Our exclusive offers bring you the best rates and additional benefits for a memorable stay at Lumière Resort Danang. Discover these special offers and book your stay today!",
  "Tặng Spa Voucher trị giá VND 300.000": "Complimentary Spa Voucher worth VND 300,000",
  "Tặng F&B voucher trị giá VND 200.000": "Complimentary F&B voucher worth VND 200,000",
  "Đưa đón miễn phí từ Sân bay Đà Nẵng (từ 2 đêm lưu trú)": "Complimentary transfers from Da Nang Airport for stays of 2 nights or more",
  "Trả phòng trễ tùy theo tình trạng phòng tại Resort": "Late check-out subject to availability at the resort",
  "Đặt phòng trực tiếp để nhận Spa Voucher VND 300.000 và F&B voucher VND 200.000 cùng nhiều quyền lợi khác.": "Book directly for a VND 300,000 Spa Voucher and a VND 200,000 F&B voucher, plus additional benefits.",
  "Biệt thự Lumière": "Lumière Villas",
  "Liên hệ để tìm hiểu lựa chọn biệt thự phù hợp cho kỳ nghỉ của bạn.": "Contact us to explore villa options for your stay."
});
const phraseTranslations = [
  ['Tổng dự kiến', 'Estimated total'], ['Cần xác nhận giá', 'Rate confirmation required'],
  ['Vui lòng chỉnh ngày ở trên.', 'Please adjust the dates above.'],
  ['Chưa tải được ảnh. Đang hiển thị ảnh khác', 'Photo unavailable. Showing another photo'],
  ['Ảnh', 'Photo'], ['Góc nhìn', 'View'], ['Hướng biển', 'Ocean view'],
  ['Hướng vườn', 'Garden view'], ['Ban công riêng', 'Private balcony'], ['Ban công', 'Balcony'],
  ['Phòng Ban Công','Balcony Room'], ['Phòng ngủ và khu tiếp khách riêng','Bedroom and separate living area'],
  ['với chỗ ngồi nhìn ra vườn','with garden seating'], ['Sân hiên hướng biển','Ocean-facing terrace'],
  ['Phòng khách rộng và bàn ăn riêng','Large living room and private dining table'],
  ['Khách thứ ba','Third guest'], ['Tiệc Giáng sinh','Christmas dinner'], ['Tiệc giao thừa','New Year dinner'],
  ['người lớn','adults'], ['khách','guests'], ['đêm','nights'], ['phòng','room'],
  ['Đã chọn','Selected'], ['Thanh toán','Payment'], ['thẻ ngân hàng','bank card'],
  ['chuyển khoản','bank transfer'], ['thanh toán tại khách sạn','pay at the hotel']
];
let language = 'vi';
try { language = localStorage.getItem('lumiere-language') === 'en' ? 'en' : 'vi'; } catch {}
const originals = new WeakMap();
function translated(text) {
  if (translations[text]) return translations[text];
  return phraseTranslations.reduce((result, pair) => result.split(pair[0]).join(pair[1]), text);
}
function translatePage() {
  translationObserver.disconnect();
  document.documentElement.lang = language;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest('script, style, select, #language')) continue;
    const text = node.textContent;
    const entry = originals.get(node);
    const original = entry && text === entry.display ? entry.original : text;
    const display = language === 'en' ? original.replace(original.trim(), translated(original.trim())) : original;
    if (text !== display) node.textContent = display;
    originals.set(node, { original, display });
  }
  translationObserver.observe(document.body, { childList:true, subtree:true, characterData:true });
}
const translationObserver = new MutationObserver(translatePage);
const languageSelect = document.getElementById('language');
languageSelect.value = language;
languageSelect.onchange = () => {
  language = languageSelect.value;
  try { localStorage.setItem('lumiere-language', language); } catch {}
  // Translate select labels while retaining their stable values for booking.
  document.querySelectorAll('#guests option').forEach(option => {
    option.textContent = language === 'en' ? option.value + (option.value === '1' ? ' adult' : ' adults') : option.value + ' người lớn';
  });
  translatePage();
};
languageSelect.onchange();
const aboutGallery = document.getElementById('about-gallery');
if (aboutGallery) {
  const previous = document.getElementById('about-previous');
  const next = document.getElementById('about-next');
  function updateGalleryButtons() {
    previous.disabled = aboutGallery.scrollLeft <= 1;
    next.disabled = aboutGallery.scrollLeft + aboutGallery.clientWidth >= aboutGallery.scrollWidth - 1;
  }
  function scrollGallery(direction) {
    aboutGallery.scrollBy({
      left: direction * aboutGallery.clientWidth * 0.75,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  }
  previous.onclick = () => scrollGallery(-1);
  next.onclick = () => scrollGallery(1);
  aboutGallery.addEventListener('scroll', updateGalleryButtons, { passive: true });
  let galleryUsed = false;
  aboutGallery.addEventListener('pointerdown', () => { galleryUsed = true; }, { passive:true });
  aboutGallery.addEventListener('keydown', () => { galleryUsed = true; });
  previous.addEventListener('click', () => { galleryUsed = true; });
  next.addEventListener('click', () => { galleryUsed = true; });
  new ResizeObserver(() => {
    if (!galleryUsed) {
      const photo = aboutGallery.children[2];
      aboutGallery.scrollTo({
        left: photo.offsetLeft - aboutGallery.offsetLeft - (aboutGallery.clientWidth - photo.offsetWidth) / 2,
        behavior: 'instant'
      });
    }
    updateGalleryButtons();
  }).observe(aboutGallery);
  updateGalleryButtons();
  Object.assign(translations, {
    'Biển Mỹ Khê':'My Khe Beach',
    'Không gian nghỉ dưỡng':'Resort setting',
    'Góc nghỉ ngơi':'A place to unwind',
    'Khoảng lặng tại spa':'Quiet moments at the spa',
    'Đà Nẵng từ trên cao':'Da Nang from above'
  });
  translatePage();
}
