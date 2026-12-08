const resortNav = document.getElementById('site-nav');
const onDetail = document.body.classList.contains('detail');
const destinations = [
  ['about', 'Về chúng tôi'], ['rooms', 'Lưu trú'], ['dining', 'Ẩm thực'],
  ['spa', 'Spa'], ['offers', 'Ưu đãi độc quyền'], ['coast', 'Điểm đến']
];
function homeLink(id) {
  return (onDetail ? 'index.html?' + stayParams() : '') + '#' + id;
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
  if (onDetail) link.href = homeLink(link.hash.slice(1));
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
  <a title="Bản đồ" aria-label="Xem bản đồ" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}" target="_blank" rel="noopener">⌖</a>
  <a title="Liên hệ" aria-label="Thông tin liên hệ" href="${homeLink('lien-he')}">✉</a>
  <div id="phone-box" hidden><small>Điện thoại minh họa</small><strong>0236 000 0000</strong>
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

const promo = document.getElementById('promo');
if (promo) {
  let seen = false;
  try { seen = sessionStorage.getItem('lumiere-breakfast') === 'seen'; } catch {}
  if (!seen) {
    promo.showModal();
    try { sessionStorage.setItem('lumiere-breakfast', 'seen'); } catch {}
  }
  document.getElementById('promo-close').onclick = () => promo.close();
  promo.querySelector('a').onclick = () => { promo.close(); document.getElementById('rooms-title').focus(); };
}
