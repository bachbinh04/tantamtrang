(() => {
  const page = document.querySelector('.about-reel');
  if (!page) return;

  const gallery = page.querySelector('.about-gallery');
  const canvas = page.querySelector('.about-film');
  const fallback = page.querySelector('.about-film-fallback img');
  const profiles = [...page.querySelectorAll('.about-profile')];
  const nameRail = gallery.querySelector('.about-names');
  const roleRail = gallery.querySelector('.about-disciplines');
  // Keep each photograph, the two moving captions and the article in the same order.
  const names = profiles.map(profile => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = profile.dataset.title;
    button.setAttribute('aria-controls', profile.id);
    nameRail.append(button);
    return button;
  });
  const roles = profiles.map(profile => {
    const label = document.createElement('span');
    label.textContent = profile.dataset.role;
    roleRail.append(label);
    return label;
  });
  const portraits = profiles.map(profile => profile.querySelector('img'));
  const openButton = page.querySelector('.about-open');
  const detail = page.querySelector('.about-detail');
  const backButton = page.querySelector('.about-back');
  const nextButton = page.querySelector('.about-next');
  const social = page.querySelector('.about-detail-social');
  const wipe = page.querySelector('.about-film-wipe');
  const canHover = matchMedia('(any-hover: hover)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const count = profiles.length;
  const mod = (value, divisor) => ((value % divisor) + divisor) % divisor;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const vertexShader = `
    attribute vec2 position;
    void main() {
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  const fragmentShader = `
    precision highp float;
    uniform sampler2D photographs;
    uniform vec2 resolution;
    uniform float phase;
    uniform float pitch;
    uniform float coreWidth;
    uniform float movement;
    uniform float total;
    uniform vec2 grid;
    uniform vec2 tileSize;
    uniform vec2 storyRange;
    uniform float colour;

    // The image is stretched horizontally by its position in the viewport.
    // A flat central region keeps faces readable; the edge curves open up
    // into the full width of the screen as the strip approaches each end.
    float opening(float y) {
      float edge = abs(y - .5) * 2.0;
      float flare = pow(smoothstep(.43, 1.0, edge), 2.2);
      return mix(coreWidth, 1.035, flare);
    }

    vec3 photograph(vec2 screen) {
      float y = screen.y;
      float bend = smoothstep(.08, .48, abs(y - .5));
      float middle = .5 + movement * (y - .5) * .028 * bend;
      float x = (screen.x - middle) / opening(y) + .5;
      float filmY = (y - .5) / pitch + phase + .5;
      float tile = mod(floor(filmY), total);
      float localY = (fract(filmY) - .075) / .85;
      float visible = smoothstep(0.0, .0035, x) * (1.0 - smoothstep(.9965, 1.0, x));
      visible *= step(0.0, localY) * step(localY, 1.0);

      // Each image occupies a protected tile of the texture atlas.
      vec2 cell = vec2(mod(tile, grid.x), floor(tile / grid.x));
      vec2 pixel = (clamp(vec2(x, localY), 0.0, 1.0) * (tileSize - 1.0) + .5) / tileSize;
      return texture2D(photographs, (cell + pixel) / grid).rgb * visible;
    }

    void main() {
      vec2 uv = vec2(gl_FragCoord.x / resolution.x, 1.0 - gl_FragCoord.y / resolution.y);
      float amount = clamp(abs(movement), 0.0, 1.0);
      // Colour separation grows with scroll speed and settles to the
      // original RGB values when the portrait stops moving.
      vec2 offset = vec2(.0032, .0085) * movement;
      vec3 normal = photograph(uv);
      vec3 separated = vec3(photograph(uv - offset).r, normal.g, photograph(uv + offset).b);
      vec3 rgb = mix(normal, separated, smoothstep(0.0, .18, amount));
      float tile = mod(floor((uv.y - .5) / pitch + phase + .5), total);
      if (tile >= storyRange.x && tile <= storyRange.y) {
        float grey = dot(rgb, vec3(.2126, .7152, .0722));
        float activeTile = 1.0 - step(.5, abs(tile - mod(floor(phase + .5), total)));
        rgb = mix(vec3(grey), rgb, activeTile * colour);
      }
      gl_FragColor = vec4(rgb, 1.0);
    }
  `;

  let renderer;
  let width = 1;
  let height = 1;
  let coreWidth = 1;
  let pitch = 1;
  let position = 0;
  let target = 0;
  let velocity = 0;
  let currentIndex = -1;
  let frame = 0;
  let previousTime = 0;
  let snapTimer = 0;
  let scrollAnchor = null;
  let drag = null;
  let suppressClickUntil = 0;
  let activeProfile = null;
  let transitioning = false;
  let colour = canHover.matches ? 0 : 1;
  let colourTarget = colour;

  function compile(gl, type, code) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader));
    }
    return shader;
  }

  async function createRenderer() {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) return;
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexShader));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentShader));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program));
    }
    gl.useProgram(program);
    const vertices = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const attribute = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);

    // Build one texture from the supplied portfolio photographs. Crop only
    // for the reel's portrait aspect ratio; the full images are in profiles.
    const atlas = document.createElement('canvas');
    const columns = Math.ceil(Math.sqrt(count * 4 / 3));
    const rows = Math.ceil(count / columns);
    const limit = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    const tileWidth = Math.floor(Math.min(640, limit / columns, limit * .75 / rows));
    const tileHeight = Math.floor(tileWidth / .75);
    atlas.width = tileWidth * columns;
    atlas.height = tileHeight * rows;
    const context = atlas.getContext('2d');
    await Promise.all(portraits.map(img => img.decode().catch(() => {})));
    portraits.forEach((img, index) => {
      if (!img.naturalWidth) img = portraits.find(photo => photo.naturalWidth);
      if (!img) return;
      const scale = Math.max(tileWidth / img.naturalWidth, tileHeight / img.naturalHeight);
      const cropWidth = tileWidth / scale;
      const cropHeight = tileHeight / scale;
      const sx = (img.naturalWidth - cropWidth) / 2;
      const sy = (img.naturalHeight - cropHeight) / 2;
      context.drawImage(img, sx, sy, cropWidth, cropHeight,
        (index % columns) * tileWidth, Math.floor(index / columns) * tileHeight, tileWidth, tileHeight);
    });

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    const uniforms = Object.fromEntries(
      ['resolution', 'phase', 'pitch', 'coreWidth', 'movement', 'total', 'photographs', 'grid', 'tileSize', 'storyRange', 'colour']
        .map(name => [name, gl.getUniformLocation(program, name)])
    );
    gl.uniform1i(uniforms.photographs, 0);
    gl.uniform1f(uniforms.total, count);
    gl.uniform2f(uniforms.grid, columns, rows);
    gl.uniform2f(uniforms.tileSize, tileWidth, tileHeight);
    const story = profiles.map(profile => profile.hasAttribute('data-story'));
    gl.uniform2f(uniforms.storyRange, story.indexOf(true), story.lastIndexOf(true));
    return () => {
      if (gl.isContextLost()) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.phase, mod(position, count));
      gl.uniform1f(uniforms.colour, colour * colour * (3 - 2 * colour));
      gl.uniform1f(uniforms.pitch, pitch / height);
      gl.uniform1f(uniforms.coreWidth, coreWidth / width);
      gl.uniform1f(uniforms.movement, reducedMotion.matches ? 0 : clamp(velocity / 5, -1, 1));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
  }

  function paint() {
    const index = mod(Math.round(position), count);
    if (index !== currentIndex) {
      currentIndex = index;
      fallback.src = portraits[index].getAttribute('src');
      fallback.toggleAttribute('data-story', profiles[index].hasAttribute('data-story'));
      openButton.setAttribute('aria-label', 'Open ' + profiles[index].dataset.title);
      names.forEach((button, i) => {
        button.classList.toggle('is-current', i === index);
        button.tabIndex = i === index ? 0 : -1;
        button.setAttribute('aria-current', i === index ? 'true' : 'false');
        roles[i].classList.toggle('is-current', i === index);
      });
    }

    names.forEach((button, i) => {
      const offset = mod(i - position + count / 2, count) - count / 2;
      const y = height * (.5 + offset * .21) - 20;
      const distance = Math.abs(offset);
      const opacity = Math.exp(-.96 * distance ** 1.6) * clamp((1.85 - distance) * 2, 0, 1);
      button.style.visibility = distance < 1.85 ? 'visible' : 'hidden';
      button.style.pointerEvents = opacity > .1 ? 'auto' : 'none';
      button.style.transform = `translateY(${y}px)`;
      roles[i].style.transform = `translateY(${y}px)`;
      button.style.opacity = opacity;
      roles[i].style.opacity = opacity;
    });

    const cardOffset = Math.round(position) - position;
    openButton.style.width = coreWidth + 'px';
    openButton.style.height = pitch * .85 + 'px';
    openButton.style.top = height / 2 + cardOffset * pitch + 'px';
    renderer?.();
  }

  function size() {
    width = gallery.clientWidth || width;
    height = gallery.clientHeight || height;
    const compact = width < 800;
    const phone = width <= 600;
    coreWidth = Math.min(width * (phone ? .57 : compact ? .43 : .24), height * (compact ? .47 : .385), 410);
    pitch = coreWidth / .75 / .85;
    const density = Math.min(devicePixelRatio || 1, 1.65);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    fallback.style.width = coreWidth + 'px';
    fallback.style.height = pitch * .85 + 'px';
    paint();
  }

  function tick(now) {
    frame = 0;
    const delta = previousTime ? clamp(now - previousTime, 1, 48) : 16.67;
    previousTime = now;
    const previous = position;
    const fadeStep = reducedMotion.matches ? 1 : delta / 1400;
    colour += clamp(colourTarget - colour, -fadeStep, fadeStep);
    const difference = target - position;

    if (reducedMotion.matches || Math.abs(difference) < .0005) {
      position = target;
    } else {
      position += difference * (1 - Math.exp(-delta / 118));
    }

    const speed = (position - previous) * 1000 / delta;
    velocity += (speed - velocity) * (1 - Math.exp(-delta / 75));
    if (Math.abs(velocity) < .008 && position === target) velocity = 0;

    paint();
    if (position !== target || velocity !== 0 || colour !== colourTarget) {
      frame = requestAnimationFrame(tick);
    } else {
      // Rebase complete turns to keep the infinite reel numerically stable.
      if (scrollAnchor === null && !drag) target = position = mod(position, count);
      previousTime = 0;
    }
  }

  function advance(value) {
    target = value;
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function snap() {
    clearTimeout(snapTimer);
    let next = Math.round(target);
    if (scrollAnchor !== null && next === scrollAnchor && Math.abs(target - scrollAnchor) > .07) {
      next += Math.sign(target - scrollAnchor);
    }
    scrollAnchor = null;
    advance(next);
  }

  function step(direction) {
    clearTimeout(snapTimer);
    scrollAnchor = null;
    advance(Math.round(target) + direction);
  }

  function select(index) {
    clearTimeout(snapTimer);
    scrollAnchor = null;
    const nearest = index + Math.round((position - index) / count) * count;
    advance(nearest);
  }

  function revealColour() {
    colourTarget = !canHover.matches || openButton.matches(':hover, :focus-visible') ? 1 : 0;
    if (!frame) frame = requestAnimationFrame(tick);
  }
  ['pointerenter', 'pointerleave', 'focus', 'blur'].forEach(event =>
    openButton.addEventListener(event, revealColour));
  canHover.addEventListener('change', revealColour);

  gallery.addEventListener('wheel', event => {
    if (transitioning || activeProfile !== null || event.ctrlKey || !event.cancelable) return;
    const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    if (!delta) return;
    event.preventDefault();
    if (scrollAnchor === null) scrollAnchor = Math.round(target);
    const pixels = delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1);
    advance(target + clamp(pixels / pitch, -1.25, 1.25));
    clearTimeout(snapTimer);
    snapTimer = setTimeout(snap, 180);
  }, { passive: false });

  gallery.addEventListener('pointerdown', event => {
    if (transitioning || event.button !== 0 || !event.isPrimary) return;
    if (event.target.closest('.about-names, .about-stepper')) return;
    clearTimeout(snapTimer);
    scrollAnchor = Math.round(position);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, start: position, moved: false };
  });

  gallery.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = drag.x - event.clientX;
    const dy = drag.y - event.clientY;
    if (!drag.moved) drag.horizontal = event.pointerType === 'touch' && Math.abs(dx) > Math.abs(dy);
    const distance = drag.horizontal ? dx : dy;
    if (!drag.moved && Math.abs(distance) < 7) return;
    if (!drag.moved) {
      gallery.setPointerCapture(event.pointerId);
      gallery.classList.add('is-dragging');
      drag.moved = true;
    }
    advance(drag.start + distance / pitch);
  });

  function release(event) {
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) {
      suppressClickUntil = performance.now() + 250;
      snap();
    } else {
      scrollAnchor = null;
    }
    drag = null;
    gallery.classList.remove('is-dragging');
  }

  gallery.addEventListener('pointerup', release);
  gallery.addEventListener('pointercancel', release);
  gallery.addEventListener('lostpointercapture', release);

  // Select directly from every visible part of the curved film, including
  // the neighbouring pictures at the top and bottom of the screen.
  canvas.addEventListener('click', event => {
    if (performance.now() < suppressClickUntil) return;
    const bounds = canvas.getBoundingClientRect();
    const y = (event.clientY - bounds.top) / height;
    const x = (event.clientX - bounds.left) / width;
    const edge = clamp((Math.abs(y - .5) * 2 - .43) / .57, 0, 1);
    const flare = (edge * edge * (3 - 2 * edge)) ** 2.2;
    const opening = coreWidth / width + (1.035 - coreWidth / width) * flare;
    const filmY = (y - .5) * height / pitch + position + .5;
    const local = mod(filmY, 1);
    if (Math.abs(x - .5) <= opening / 2 && local > .075 && local < .925) {
      openProfile(mod(Math.floor(filmY), count));
    }
  });

  names.forEach((button, index) => {
    button.addEventListener('click', () => openProfile(index));
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible')) select(index);
    });
  });

  openButton.addEventListener('click', () => {
    if (performance.now() >= suppressClickUntil) openProfile(currentIndex);
  });

  page.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => step(Number(button.dataset.step)));
  });

  const wipeImages = [
    'images/about/hero.jpg', 'images/photography-19.jpg', 'images/ex-works.png',
    'images/about/gr2.png', 'images/dino-01.jpg', 'images/about-user-03.png', 'images/about-user-02.png'
  ];
  const strips = [...wipe.children];
  strips.forEach((strip, index) => {
    strip.style.backgroundImage = `url("${wipeImages[index]}")`;
    strip.style.backgroundPosition = `${index / (strips.length - 1) * 100}% center`;
  });

  async function animateWipe(cover) {
    if (reducedMotion.matches || typeof strips[0].animate !== 'function') return;
    wipe.classList.add('is-active');
    await Promise.all(strips.map((strip, index) => strip.animate([
      { transform: cover ? 'scaleX(0)' : 'scaleX(1.015)' },
      { transform: cover ? 'scaleX(1.015)' : 'scaleX(0)' }
    ], {
      duration: cover ? 340 : 450,
      delay: Math.abs(index - 3) * 38,
      easing: 'cubic-bezier(.7,0,.2,1)',
      fill: 'forwards'
    }).finished.catch(() => {})));
    if (!cover) wipe.classList.remove('is-active');
  }

  async function showProfile(index, animate = true) {
    if (transitioning || index === activeProfile) return;
    transitioning = true;
    if (animate) await animateWipe(true);
    activeProfile = index;
    detail.hidden = index === null;
    gallery.inert = index !== null;
    gallery.setAttribute('aria-hidden', index !== null ? 'true' : 'false');
    profiles.forEach((profile, i) => { profile.hidden = i !== index; });
    if (index !== null) {
      clearTimeout(snapTimer);
      scrollAnchor = null;
      position = target = index;
      velocity = 0;
      paint();
      const profile = profiles[index];
      nextButton.querySelector('span').textContent = profiles[mod(index + 1, count)].dataset.title;
      profile.querySelector('.about-profile-copy').append(nextButton);
      social.hidden = profile.hasAttribute('data-story');
      detail.setAttribute('aria-label', profile.dataset.title);
      detail.scrollTop = 0;
      backButton.focus({ preventScroll: true });
    } else {
      openButton.focus({ preventScroll: true });
    }
    if (animate) await animateWipe(false);
    transitioning = false;
  }

  function openProfile(index) {
    if (transitioning || activeProfile !== null || index < 0) return;
    history.pushState({ aboutPortrait: profiles[index].id }, '', '#' + profiles[index].id);
    showProfile(index);
  }

  function closeProfile() {
    if (transitioning || activeProfile === null) return;
    if (history.state?.aboutPortrait) {
      history.back();
    } else {
      history.replaceState(null, '', location.pathname + location.search);
      showProfile(null);
    }
  }

  function hashIndex() {
    if (location.hash === '#my-story') return 0;
    const i = profiles.findIndex(profile => '#' + profile.id === location.hash);
    return i === -1 ? null : i;
  }

  // A single history entry covers reading several chapters. Back always
  // returns to the same image on the reel, including on a direct visit.
  function readAdjacent(direction) {
    if (transitioning || activeProfile === null) return;
    const index = mod(activeProfile + direction, count);
    history.replaceState(history.state, '', '#' + profiles[index].id);
    showProfile(index);
  }
  nextButton.addEventListener('click', () => readAdjacent(1));
  backButton.addEventListener('click', closeProfile);
  window.addEventListener('popstate', () => {
    // If the browser history changes during the wipe, finish the current
    // animation and then bring the displayed profile in sync with the URL.
    const synchronize = () => {
      if (transitioning) {
        setTimeout(synchronize, 50);
      } else {
        showProfile(hashIndex());
      }
    };
    synchronize();
  });

  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        document.querySelector('.photo-view[open]') || event.target.closest('header')) return;
    if (event.key === 'Escape' && activeProfile !== null) {
      event.preventDefault();
      closeProfile();
      return;
    }
    if (transitioning) return;
    if (activeProfile !== null) {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        readAdjacent(event.key === 'ArrowRight' ? 1 : -1);
      }
      return;
    }
    const direction = ['ArrowDown', 'PageDown', 'ArrowRight'].includes(event.key) ? 1
      : ['ArrowUp', 'PageUp', 'ArrowLeft'].includes(event.key) ? -1 : 0;
    if (direction) {
      event.preventDefault();
      step(direction);
    }
  });

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    gallery.classList.remove('has-film');
    renderer = undefined;
  });
  canvas.addEventListener('webglcontextrestored', initializeFilm);

  async function initializeFilm() {
    try {
      renderer = await createRenderer();
      if (renderer) {
        size();
        gallery.classList.add('has-film');
      }
    } catch (error) {
      console.warn('About gallery is using its static portrait fallback.', error);
    }
  }

  gallery.classList.add('is-ready');
  new ResizeObserver(size).observe(gallery);
  size();
  const initial = hashIndex();
  if (initial !== null) showProfile(initial, false);
  initializeFilm();
})();
