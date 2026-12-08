const film = document.querySelector('#beach-film');
const videoControl = document.querySelector('#video-control');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
film.muted = true;

function playFilm() {
  if (!film.hasAttribute('src')) film.src = film.dataset.source;
  film.play().catch(() => {});
}

videoControl.hidden = false;
videoControl.addEventListener('click', () => film.paused ? playFilm() : film.pause());
film.addEventListener('playing', () => videoControl.textContent = 'Tạm dừng video');
film.addEventListener('pause', () => videoControl.textContent = 'Phát video');
film.addEventListener('error', () => {
  videoControl.hidden = true;
  film.removeAttribute('src');
  film.load();
});
reducedMotion.addEventListener('change', event => {
  if (event.matches) film.pause();
});
if (!reducedMotion.matches) playFilm();
