(() => {
  const page = document.querySelector('.work-index');
  if (!page) return;

  const gallery = page.querySelector('.work-gallery');
  const viewer = page.querySelector('.work-viewer');
  const open = viewer.querySelector('.work-open');
  const announcement = viewer.querySelector('.work-announcement');
  const play = viewer.querySelector('.work-play');
  play.hidden = false;
  const tiles = [...gallery.querySelectorAll('.work-tile')];
  const frames = [...viewer.querySelectorAll('.work-frame')];
  if (!tiles.length || tiles.length !== frames.length) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 801px)');
  const preview = window.name === 'ttt-transition-preview';
  const duration = 6500;
  const easing = 'cubic-bezier(.22,.75,.18,1)';
  const video = viewer.querySelector('video');
  const calendar = viewer.querySelector('[data-motion]');
  const still = calendar.getAttribute('src');
  let index = 0;
  let previous = null;
  let timer;
  let hoverTimer;
  let hoveredTile = null;
  let leaving = false;
  let auto = !motion.matches;
  let animateMedia = !motion.matches;
  let hovering = false;
  let gesture;
  let suppressClick = false;

  function syncPlayback() {
    clearTimeout(timer);
    const visible = !preview && !document.hidden && !leaving;
    const running = visible && auto && !hovering && !gesture;
    play.textContent = auto ? 'Pause slideshow' : 'Play slideshow';
    if (running) timer = setTimeout(() => show(index + 1, 1), duration);

    // A cross-page preview must remain on the same frame as the incoming page.
    const moving = visible && animateMedia;
    viewer.classList.toggle('is-still', !moving);
    if (moving && frames[index].contains(video)) {
      if (video.paused) video.play().catch(() => {});
    } else {
      video.pause();
    }
    const src = moving && frames[index].contains(calendar) ? calendar.dataset.motion : still;
    if (calendar.getAttribute('src') !== src) calendar.src = src;
  }

  // Only the current and outgoing frames are ever composited. Cancel a cut
  // when a fast pointer or trackpad selects another category midway through.
  function changeFrame(from, to, direction) {
    if (previous) {
      previous.getAnimations?.().forEach(a => a.cancel());
      previous.classList.remove('is-leaving');
    }
    from.getAnimations?.().forEach(a => a.cancel());
    from.classList.remove('is-active');
    to.classList.add('is-active');
    previous = null;
    if (motion.matches || !to.animate) return;

    previous = from;
    from.classList.add('is-leaving');
    const timing = { duration: 630, easing };
    from.animate([
      { transform: 'translateY(0)', opacity: 1 },
      { transform: 'translateY(' + (-direction * 19) + '%)', opacity: .32 }
    ], timing);
    const cut = to.animate([
      { clipPath: direction > 0 ? 'inset(100% 0 0)' : 'inset(0 0 100%)',
        transform: 'translateY(' + (direction * 10) + '%) scale(1.06)' },
      { clipPath: 'inset(0 0 0)', transform: 'none' }
    ], timing);
    cut.onfinish = () => {
      if (previous !== from) return;
      from.classList.remove('is-leaving');
      previous = null;
    };
  }

  function show(target, direction = Math.sign(target - index)) {
    const next = (target + tiles.length) % tiles.length;
    if (next !== index) changeFrame(frames[index], frames[next], direction);
    index = next;
    const tile = tiles[index];
    const name = tile.textContent.trim();
    tiles.forEach((item, i) => item.classList.toggle('is-active', i === index));
    open.href = tile.href;
    const label = frames[index].hasAttribute('data-pending')
      ? name + ', work in progress' : name + ', ' + frames[index].dataset.title;
    open.setAttribute('aria-label', 'Open ' + label);
    if (!auto) announcement.textContent = name + ', ' + (index + 1) + ' of ' + tiles.length;
    syncPlayback();
  }

  function select(i) {
    clearTimeout(hoverTimer);
    auto = false;
    show(i);
  }

  tiles.forEach((tile, i) => {
    // Ignore a stationary pointer when the page first slides into view.
    tile.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || hoveredTile === tile) return;
      hoveredTile = tile;
      clearTimeout(hoverTimer);
      if (index !== i) hoverTimer = setTimeout(() => show(i), 65);
    });
    tile.addEventListener('focus', () => {
      if (auto || index !== i) select(i);
    });
  });

  // Keep the highlighted work steady while the visitor moves to its link.
  for (const element of [gallery, open]) {
    element.addEventListener('pointermove', event => {
      if (!hovering && event.pointerType === 'mouse') {
        hovering = true;
        syncPlayback();
      }
    });
    element.addEventListener('pointerleave', () => {
      hoveredTile = null;
      clearTimeout(hoverTimer);
      if (!hovering) return;
      hovering = false;
      syncPlayback();
    });
  }

  play.addEventListener('click', () => {
    auto = !auto;
    animateMedia = auto;
    hovering = false;
    syncPlayback();
  });

  page.addEventListener('focusin', e => {
    if (auto && e.target !== play && e.target.matches(':focus-visible')) {
      auto = false;
      syncPlayback();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || leaving) return;
    if (event.target.closest('.topbar')) return;
    const direction = { ArrowLeft:-1, ArrowUp:-1, ArrowRight:1, ArrowDown:1 }[event.key];
    if (!direction) return;
    if (!desktop.matches && !page.contains(event.target) && ['ArrowUp','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    select(index + direction);
    if (gallery.contains(event.target)) tiles[index].focus();
  });

  // Only consume the wheel if the entire index fits. On short screens the
  // browser must still be able to scroll to the last link.
  let distance = 0;
  let lastWheel = 0;
  let lastChange = 0;
  window.addEventListener('wheel', e => {
    if (!desktop.matches || document.documentElement.scrollHeight > innerHeight + 1 ||
        e.ctrlKey || e.shiftKey || e.metaKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
    if (e.cancelable) e.preventDefault();
    const now = performance.now();
    const amount = e.deltaY * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight : 1);
    if (now - lastWheel > 160 || distance * amount < 0) distance = 0;
    const tail = now - lastWheel < 110 && now - lastChange < 420;
    lastWheel = now;
    if (tail || leaving) return;
    distance += amount;
    if (Math.abs(distance) < 38) return;
    select(index + Math.sign(distance));
    distance = 0;
    lastChange = now;
  }, { passive: false });

  // Horizontal dragging on the artwork leaves vertical page scrolling intact.
  open.addEventListener('dragstart', event => event.preventDefault());
  open.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    gesture = { id:event.pointerId, x:event.clientX, y:event.clientY };
    open.setPointerCapture(event.pointerId);
    syncPlayback();
  });
  open.addEventListener('pointerup', event => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = null;
    suppressClick = Math.hypot(dx, dy) > 12;
    if (Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(dy)) select(index - Math.sign(dx));
    else syncPlayback();
  });
  open.addEventListener('lostpointercapture', () => {
    if (gesture) { gesture = null; syncPlayback(); }
  });
  open.addEventListener('click', event => {
    if (suppressClick && event.detail) event.preventDefault();
    suppressClick = false;
  });

  document.addEventListener('visibilitychange', syncPlayback);
  window.addEventListener('page:leave', () => { leaving = true; syncPlayback(); });
  window.addEventListener('pagehide', () => { leaving = true; syncPlayback(); });
  window.addEventListener('pageshow', event => {
    if (event.persisted) { leaving = hovering = false; syncPlayback(); }
  });
  motion.addEventListener('change', () => {
    auto = animateMedia = !motion.matches;
    syncPlayback();
  });
  // Back to Works should lead to the project the visitor just left.
  const referrer = document.referrer.split(/[?#]/)[0];
  const returning = preview ? -1 : tiles.findIndex(tile => tile.href === referrer);
  if (returning >= 0) {
    auto = false;
    frames[index].classList.remove('is-active');
    index = returning;
    frames[index].classList.add('is-active');
  }
  show(index);
})();
