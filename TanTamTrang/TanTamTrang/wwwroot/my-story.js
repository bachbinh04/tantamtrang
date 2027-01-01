(() => {
  const viewer = document.querySelector('.photo-view');
  if (!viewer) return;
  const enlarged = viewer.querySelector('img');
  document.querySelectorAll('button.about-profile-image').forEach(button => {
    button.addEventListener('click', () => {
      const photo = button.querySelector('img');
      enlarged.src = photo.currentSrc || photo.src;
      enlarged.alt = photo.alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', () => viewer.close());
  window.addEventListener('popstate', () => viewer.close());
})();
