(() => {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.navigation');
  const closeMenu = () => {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Abrir menú');
    navigation.classList.remove('open');
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    navigation.classList.toggle('open', open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menu.focus();
    }
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });
  const dialog = document.querySelector('#video-dialog');
  const container = document.querySelector('#video-container');
  const title = document.querySelector('#video-title');
  const fallback = document.querySelector('#youtube-fallback');
  let trigger;
  document.querySelectorAll('[data-video]').forEach(button => {
    button.addEventListener('click', () => {
      const videoId = button.dataset.video;
      if (!/^[\w-]{11}$/.test(videoId)) return;
      const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
      if (location.protocol === 'file:' || typeof dialog.showModal !== 'function') {
        window.open(videoUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      trigger = button;
      closeMenu();
      title.textContent = button.dataset.title;
      fallback.href = videoUrl;
      const player = document.createElement('iframe');
      player.title = `Último Hombre · ${button.dataset.title}`;
      player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
      player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.allowFullscreen = true;
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      container.replaceChildren(player);
      dialog.showModal();
      document.body.classList.add('modal-open');
    });
  });
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    container.replaceChildren();
    document.body.classList.remove('modal-open');
    trigger?.focus({ preventScroll: true });
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
