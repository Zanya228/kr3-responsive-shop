(() => {
  const form = document.querySelector('.catalog-filters__form');
  const grid = document.querySelector('.catalog-layout__products .products-grid');
  const cards = Array.from(grid.querySelectorAll('[data-id]'));
  const search = document.getElementById('catalog-search');
  const category = document.getElementById('catalog-category');
  const priceFrom = document.getElementById('price-from');
  const priceTo = document.getElementById('price-to');
  const sort = document.getElementById('catalog-sort');
  const favoritesOnly = document.getElementById('favorites-only');
  const error = document.getElementById('catalog-error');
  const status = document.getElementById('favorites-status');
  const storageKey = 'tech-shop-favorites';
  let favorites = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) favorites = new Set(saved.filter(id => Object.hasOwn(products, id)));
  } catch {
    status.textContent = 'Сохранение избранного недоступно. Выбор действует до закрытия страницы.';
  }

  function update() {
    const min = priceFrom.value === '' ? 0 : Number(priceFrom.value);
    const max = priceTo.value === '' ? Infinity : Number(priceTo.value);
    const valid = priceFrom.validity.valid && priceTo.validity.valid && min <= max;
    error.hidden = valid;
    error.textContent = valid ? '' : 'Укажите неотрицательные цены: «От» не должно быть больше «До».';
    if (!valid) return;
    const query = search.value.trim().toLocaleLowerCase('ru');
    const ordered = [...cards];
    if (sort.value === 'price-asc') ordered.sort((a, b) => products[a.dataset.id].price - products[b.dataset.id].price);
    if (sort.value === 'price-desc') ordered.sort((a, b) => products[b.dataset.id].price - products[a.dataset.id].price);
    if (sort.value === 'title') ordered.sort((a, b) => products[a.dataset.id].title.localeCompare(products[b.dataset.id].title, 'ru'));
    let count = 0;
    ordered.forEach(card => {
      const id = card.dataset.id;
      const item = products[id];
      const text = `${item.title} ${item.description}`.toLocaleLowerCase('ru');
      card.hidden = !(text.includes(query) && (!category.value || category.value === id) &&
        item.price >= min && item.price <= max && (!favoritesOnly.checked || favorites.has(id)));
      if (!card.hidden) count += 1;
      const button = card.querySelector('[data-favorite]');
      const selected = favorites.has(id);
      button.setAttribute('aria-pressed', String(selected));
      button.textContent = selected ? '♥ В избранном' : '♡ В избранное';
      button.setAttribute('aria-label', `${selected ? 'Убрать из избранного' : 'Добавить в избранное'}: ${item.shortTitle}`);
      grid.append(card);
    });
    document.getElementById('catalog-count').textContent = `Найдено: ${count} из ${cards.length}. В избранном: ${favorites.size}.`;
    document.getElementById('catalog-empty').hidden = count !== 0;
  }

  form.addEventListener('submit', event => { event.preventDefault(); update(); });
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-favorite]');
    if (!button) return;
    const id = button.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...favorites]));
      status.textContent = '';
    } catch {
      status.textContent = 'Не удалось сохранить избранное. Выбор действует до закрытия страницы.';
    }
    update();
    if (button.closest('.product-card').hidden) favoritesOnly.focus();
  });
  update();
})();
