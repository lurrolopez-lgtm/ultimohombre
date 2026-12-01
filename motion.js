(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('[data-slide]')];
  const toggle = document.querySelector('.motion-toggle');
  const canvas = document.querySelector('.hero-fire');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  let focusWithin = false;
  let visible = true;
  let active = 0;
  let slideClock = 0;
  let previousTime = 0;
  let time = 0;
  let surge = 0;
  let frame = 0;
  let gl, program, locations, buffer;

  const vertexSource = 'attribute vec2 a_position; varying vec2 v_uv; void main(){v_uv=a_position*.5+.5;gl_Position=vec4(a_position,0.,1.);}';
  const fragmentSource = `
    precision mediump float;
    varying vec2 v_uv;
    uniform float u_time;
    uniform float u_surge;
    uniform float u_aspect;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
    float fbm(vec2 p){float f=0.;float a=.5;for(int i=0;i<5;i++){f+=a*noise(p);p=p*2.03+vec2(7.1,1.3);a*=.5;}return f;}
    void main(){
      vec2 uv=v_uv;
      float t=u_time;
      float x=uv.x*max(u_aspect,1.)*3.2;
      float y=uv.y/(.62+u_surge*.5);
      float warp=fbm(vec2(x*.65,y*2.1-t*.55));
      float turbulence=fbm(vec2(x+warp*1.6,y*3.9-t*1.7));
      float detail=fbm(vec2(x*2.1-warp,y*6.2-t*2.5));
      float fuel=pow(max(1.-y,0.),2.15)*1.6;
      float heat=max(fuel-turbulence*.93-detail*.39,0.);
      float alpha=smoothstep(.04,.31,heat)*(1.-smoothstep(.72,1.,uv.y));
      vec3 red=vec3(.75,.035,.005);
      vec3 orange=vec3(1.,.28,.018);
      vec3 yellow=vec3(1.,.78,.22);
      vec3 color=mix(red,orange,smoothstep(.05,.4,heat));
      color=mix(color,yellow,smoothstep(.4,.82,heat));
      alpha*=.84;
      gl_FragColor=vec4(color*alpha,alpha);
    }`;

  function makeShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null; }
    return shader;
  }
  function initializeFire() {
    try {
      gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
      if (!gl) return;
      const vertex = makeShader(gl.VERTEX_SHADER, vertexSource);
      const fragment = makeShader(gl.FRAGMENT_SHADER, fragmentSource);
      if (!vertex || !fragment) return;
      program = gl.createProgram();
      gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);
      buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      locations = { time: gl.getUniformLocation(program, 'u_time'), surge: gl.getUniformLocation(program, 'u_surge'), aspect: gl.getUniformLocation(program, 'u_aspect') };
      gl.deleteShader(vertex); gl.deleteShader(fragment);
      hero.classList.add('fire-ready'); resize(); renderFire();
    } catch { hero.classList.remove('fire-ready'); }
  }
  function resize() {
    if (!gl || !locations) return;
    const box = canvas.getBoundingClientRect();
    // A small rendering surface keeps the effect light on phones.
    const scale = Math.min(1, 900 / Math.max(box.width, 1));
    canvas.width = Math.max(1, Math.round(box.width * scale));
    canvas.height = Math.max(1, Math.round(box.height * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(locations.aspect, box.width / Math.max(box.height, 1));
    renderFire();
  }
  function renderFire() {
    if (!gl || !locations || gl.isContextLost()) return;
    gl.uniform1f(locations.time, time); gl.uniform1f(locations.surge, surge);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
  function showSlide(index, animate = true) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.classList.toggle('is-active', i === active); slide.setAttribute('aria-hidden', String(i !== active)); });
    dots.forEach((dot, i) => { dot.classList.toggle('is-current', i === active); dot.setAttribute('aria-pressed', String(i === active)); });
    if (animate && !paused && !focusWithin && !reducedMotion.matches) { surge = 1; hero.classList.add('fire-surge'); }
    slideClock = 0;
  }
  function updateToggle() {
    hero.classList.toggle('motion-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute('aria-label', paused ? 'Reanudar animación de portada' : 'Pausar animación de portada');
    toggle.querySelector('.motion-label').textContent = paused ? 'REANUDAR' : 'PAUSAR';
    toggle.querySelector('.motion-icon').textContent = paused ? '▶' : 'Ⅱ';
  }
  function tick(timestamp) {
    frame = 0;
    if (!visible || document.hidden || paused || focusWithin) return;
    const dt = previousTime ? Math.min((timestamp - previousTime) / 1000, .08) : 0;
    previousTime = timestamp;
    time += dt; slideClock += dt;
    surge = Math.max(0, surge - dt * .6);
    if (surge === 0) hero.classList.remove('fire-surge');
    if (slideClock >= 7) showSlide(active + 1);
    renderFire();
    frame = requestAnimationFrame(tick);
  }
  function synchronize() {
    cancelAnimationFrame(frame); frame = 0; previousTime = 0;
    const running = visible && !document.hidden && !paused && !focusWithin;
    hero.classList.toggle('motion-paused', !running);
    if (running) frame = requestAnimationFrame(tick);
  }
  toggle.addEventListener('click', () => {
    paused = !paused;
    // An explicit resume takes priority over the automatic focus pause.
    if (!paused) focusWithin = false;
    updateToggle(); synchronize();
  });
  dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.slide))));
  // Keep the selected photo still while the visitor uses the hero controls.
  hero.addEventListener('focusin', () => { focusWithin = true; synchronize(); });
  hero.addEventListener('focusout', event => {
    focusWithin = hero.contains(event.relatedTarget);
    synchronize();
  });
  const dotGroup = document.querySelector('.gallery-dots');
  dotGroup.addEventListener('keydown', event => {
    const current = dots.indexOf(document.activeElement);
    if (current < 0) return;
    let next;
    if (event.key === 'ArrowRight') next = (current + 1) % dots.length;
    else if (event.key === 'ArrowLeft') next = (current + dots.length - 1) % dots.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = dots.length - 1;
    else return;
    event.preventDefault();
    showSlide(next, false);
    dots[next].focus();
  });
  reducedMotion.addEventListener('change', event => { paused = event.matches; updateToggle(); synchronize(); });
  document.addEventListener('visibilitychange', synchronize);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; synchronize(); }, { threshold: .01 }).observe(hero);
  new ResizeObserver(resize).observe(canvas);
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); hero.classList.remove('fire-ready'); });
  canvas.addEventListener('webglcontextrestored', () => initializeFire());
  window.addEventListener('pagehide', () => cancelAnimationFrame(frame));
  updateToggle(); initializeFire(); synchronize();
})();
