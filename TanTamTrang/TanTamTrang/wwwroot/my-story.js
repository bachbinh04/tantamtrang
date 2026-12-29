(() => {
  const lead = document.querySelector('.story-lead');
  const childhood = lead.querySelector('.memory');
  const dissolve = matchMedia('(min-width: 801px) and (prefers-reduced-motion: no-preference)');
  let frame = 0;

  function draw() {
    frame = 0;
    if (!dissolve.matches) return;
    const passage = lead.querySelector('.childhood .passage').getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (innerHeight * .86 - passage.top) / (innerHeight * .58)));
    lead.style.setProperty('--past', progress * progress * (3 - 2 * progress));
    childhood.inert = progress < .5;
  }

  function update() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function layout() {
    lead.classList.toggle('is-dissolving', dissolve.matches);
    childhood.inert = false;
    window.removeEventListener('scroll', update);
    if (dissolve.matches) {
      window.addEventListener('scroll', update, { passive: true });
      draw();
    }
  }
  window.addEventListener('resize', update);
  window.addEventListener('pageshow', layout);
  dissolve.addEventListener('change', layout);
  layout();

  const viewer = document.querySelector('.photo-view');
  const enlarged = viewer.querySelector('img');
  document.querySelectorAll('.memory').forEach(button => {
    button.addEventListener('click', () => {
      const photo = button.querySelector('img');
      enlarged.src = photo.currentSrc || photo.src;
      enlarged.alt = photo.alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', () => viewer.close());
})();
