const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menú');
  navigation.classList.remove('open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
window.matchMedia('(min-width: 701px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const dialog = document.querySelector('#video-dialog');
const videoContainer = document.querySelector('#video-container');
let lastVideoButton;
document.querySelectorAll('[data-video]').forEach(button => {
  button.addEventListener('click', () => {
    closeMenu();
    lastVideoButton = button;
    const videoId = button.dataset.video;
    const title = button.dataset.title;
    document.querySelector('#video-title').textContent = title;
    document.querySelector('#youtube-fallback').href = `https://www.youtube.com/watch?v=${videoId}`;
    const player = document.createElement('iframe');
    player.title = `Último Hombre — ${title}`;
    player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    videoContainer.replaceChildren(player);
    dialog.showModal();
    document.body.classList.add('modal-open');
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  videoContainer.replaceChildren();
  document.body.classList.remove('modal-open');
  lastVideoButton?.focus({ preventScroll: true });
});
document.querySelector('#year').textContent = new Date().getFullYear();
