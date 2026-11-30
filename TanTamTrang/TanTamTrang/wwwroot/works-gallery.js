(() => {
  const tiles = document.querySelectorAll('.work-tile');
  const gallery = document.querySelector('.work-gallery');
  // Start the preview and the destination at the same scroll position.
  if (window.name === 'ttt-transition-preview' || document.documentElement.classList.contains('wc-instant')) {
    window.scrollTo(0, 0);
    if (gallery) gallery.scrollLeft = 0;
  }
  // Enable the hover treatment only after the pointer actually moves.
  window.addEventListener('pointermove', event => {
    if (event.movementX || event.movementY) document.body.classList.add('work-hover-ready');
  }, { passive:true });
})();
