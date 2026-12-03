(() => {
  const tiles = [...document.querySelectorAll('.work-gallery .work-tile')];
  const frames = [...document.querySelectorAll('.works-project-preview .work-frame')];
  if (!tiles.length || tiles.length !== frames.length) return;

  let current = 0;
  let wheelDistance = 0;
  const narrow = window.matchMedia('(max-width:740px)');

  function show(index) {
    tiles[current].classList.remove('is-active');
    frames[current].classList.remove('is-active');
    current = index;
    tiles[current].classList.add('is-active');
    frames[current].classList.add('is-active');
  }

  show(0);
  tiles.forEach((tile, index) => {
    const select = () => { if (index !== current) show(index); };
    tile.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') select(); });
    tile.addEventListener('focus', select);
  });

  window.addEventListener('wheel', event => {
    if (narrow.matches || !event.cancelable || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    const next = current + Math.sign(event.deltaY);
    if (next < 0 || next >= tiles.length) {
      wheelDistance = 0;
      return;
    }
    event.preventDefault();
    const distance = event.deltaY * (event.deltaMode === 0 ? 1 : 32);
    wheelDistance = Math.sign(distance) === Math.sign(wheelDistance) ? wheelDistance + distance : distance;
    if (Math.abs(wheelDistance) < 55) return;
    wheelDistance = 0;
    show(next);
  }, { passive:false });

  // Keep the incoming preview and the new page aligned.
  if (window.name === 'ttt-transition-preview' || document.documentElement.classList.contains('wc-instant')) {
    window.scrollTo(0, 0);
  }
})();
