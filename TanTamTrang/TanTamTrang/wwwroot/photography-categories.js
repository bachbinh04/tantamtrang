(() => {
  const categories = document.querySelector('.photo-categories');
  const heading = document.querySelector('.photo-category-heading');
  const grid = document.querySelector('.photo-grid');
  const title = heading.querySelector('h2');
  const back = heading.querySelector('.photo-category-back');
  const figures = Array.from(grid.querySelectorAll('figure'));
  let selectedButton;
  function showCategories() {
    categories.hidden = false;
    heading.hidden = true;
    grid.hidden = true;
    if (selectedButton) selectedButton.focus({ preventScroll: true });
  }
  categories.addEventListener('click', event => {
    const button = event.target.closest('button[data-category]');
    if (!button) return;
    selectedButton = button;
    const category = button.dataset.category;
    figures.forEach(figure => { figure.hidden = figure.dataset.category !== category; });
    title.textContent = category;
    categories.hidden = true;
    heading.hidden = false;
    grid.hidden = false;
    title.focus({ preventScroll: true });
    heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  back.addEventListener('click', showCategories);
  showCategories();
})();
