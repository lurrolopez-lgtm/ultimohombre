(() => {
  'use strict';

  const themeButton = document.querySelector('#theme-toggle');
  const themeLabel = themeButton.querySelector('[data-theme-label]');
  const applyTheme = (theme, persist = false) => {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeLabel.textContent = dark ? 'Ver en blanco' : 'Ver en negro';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? 'Cambiar la página a blanco' : 'Cambiar la página a negro');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#000000' : '#ffffff');
    if (persist) {
      try { window.localStorage.setItem('ultimo-hombre-theme', dark ? 'dark' : 'light'); } catch {}
    }
  };
  applyTheme(document.documentElement.dataset.theme);
  themeButton.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true));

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
  navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); }
  });
  window.matchMedia('(min-width:1281px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
  const premiereConfig = window.ULTIMO_HOMBRE?.premiere;
  const premiere = premiereConfig?.youtubeId;
  const validVideo = value => typeof value === 'string' && /^[\w-]{11}$/.test(value);
  if (validVideo(premiere)) {
    const surface = document.querySelector('#caminos-premiere');
    const play = document.querySelector('#premiere-play');
    surface.dataset.state = 'available';
    const premiereTitle = premiereConfig.title || 'Caminos · Sonido directo';
    const premiereDescription = premiereConfig.description || 'Caminos · Nuevo videoclip · Sonido directo';
    surface.setAttribute('aria-label', premiereDescription);
    play.dataset.title = premiereTitle;
    play.setAttribute('aria-label', `Reproducir ${premiereTitle} de Último Hombre`);
    play.dataset.video = premiere;
    play.hidden = false;
    document.querySelector('#poster-status').hidden = true;
    document.querySelector('#premiere-state').textContent = premiereDescription;
  }
  const dialog = document.querySelector('#video-dialog');
  const container = document.querySelector('#video-container');
  const title = document.querySelector('#video-title');
  const fallback = document.querySelector('#youtube-fallback');
  let trigger;
  document.querySelectorAll('[data-video]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.video;
    if (!validVideo(id)) return;
    const url = `https://www.youtube.com/watch?v=${id}`;
    if (location.protocol === 'file:' || typeof dialog.showModal !== 'function') { window.open(url, '_blank', 'noopener,noreferrer'); return; }
    closeMenu(); trigger = button;
    title.textContent = button.dataset.title;
    fallback.href = url;
    const player = document.createElement('iframe');
    player.title = `Último Hombre · ${button.dataset.title}`;
    player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    container.replaceChildren(player); dialog.showModal(); document.body.classList.add('modal-open');
  }));
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const r = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => { container.replaceChildren(); document.body.classList.remove('modal-open'); trigger?.focus({preventScroll:true}); });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();

