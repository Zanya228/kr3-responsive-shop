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
  const isFavoritesPage = document.body.classList.contains('favorites-page');
  let favorites = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) favorites = new Set(saved.filter(id => Object.hasOwn(products, id)));
  } catch {
    status.textContent = 'Сохранение избранного недоступно. Выбор действует до закрытия страницы.';
  }

  let applied = { min: 0, max: Infinity, query: '', category: '', sort: 'default', favoritesOnly: isFavoritesPage };

  function applyFilters() {
    const min = priceFrom.value === '' ? 0 : Number(priceFrom.value);
    const max = priceTo.value === '' ? Infinity : Number(priceTo.value);
    const valid = priceFrom.validity.valid && priceTo.validity.valid && min <= max;
    error.hidden = valid;
    error.textContent = valid ? '' : 'Укажите неотрицательные цены: «От» не должно быть больше «До».';
    if (!valid) return;
    applied = {
      min, max, query: search.value.trim().toLocaleLowerCase('ru'),
      category: category.value, sort: sort.value, favoritesOnly: isFavoritesPage || favoritesOnly.checked,
    };
    update();
  }

  function update() {
    const ordered = [...cards];
    if (applied.sort === 'price-asc') ordered.sort((a, b) => products[a.dataset.id].price - products[b.dataset.id].price);
    if (applied.sort === 'price-desc') ordered.sort((a, b) => products[b.dataset.id].price - products[a.dataset.id].price);
    if (applied.sort === 'title') ordered.sort((a, b) => products[a.dataset.id].title.localeCompare(products[b.dataset.id].title, 'ru'));
    let count = 0;
    const revealed = [];
    ordered.forEach(card => {
      const id = card.dataset.id;
      const item = products[id];
      const text = `${item.title} ${item.description}`.toLocaleLowerCase('ru');
      const wasHidden = card.hidden;
      card.hidden = !(text.includes(applied.query) && (!applied.category || applied.category === (item.category || id)) &&
        item.price >= applied.min && item.price <= applied.max && (!applied.favoritesOnly || favorites.has(id)));
      if (!card.hidden) count += 1;
      if (wasHidden && !card.hidden) revealed.push(card);
      const button = card.querySelector('[data-favorite]');
      const selected = favorites.has(id);
      button.setAttribute('aria-pressed', String(selected));
      button.setAttribute('aria-label', `${selected ? 'Убрать из избранного' : 'Добавить в избранное'}: ${item.shortTitle}`);
      grid.append(card);
    });
    document.getElementById('catalog-count').textContent = isFavoritesPage ? `Найдено товаров: ${count} · В избранном: ${favorites.size}` : `Найдено: ${count} из ${cards.length}. В избранном: ${favorites.size}.`;
    document.getElementById('catalog-empty').hidden = count !== 0;
    if (isFavoritesPage) {
      document.getElementById('favorites-empty-title').textContent = favorites.size ? 'Подходящих товаров не найдено' : 'В избранном пока пусто';
      document.getElementById('favorites-empty-description').textContent = favorites.size ? 'Измените запрос или сбросьте фильтры, чтобы увидеть сохранённые товары.' : 'Нажмите на сердечко в карточке, чтобы сохранить товар.';
    }
    document.dispatchEvent(new CustomEvent('catalog:revealed', { detail: revealed }));
  }

  search.addEventListener('input', () => {
    applied.query = search.value.trim().toLocaleLowerCase('ru');
    update();
  });
  form.addEventListener('submit', event => { event.preventDefault(); applyFilters(); });
  form.addEventListener('reset', () => setTimeout(applyFilters, 0));
  document.addEventListener('shop:favorites-changed', event => {
    favorites = new Set(event.detail);
    update();
    const active = document.activeElement;
    if (active?.closest('.product-card')?.hidden) search.focus();
  });
  const requestedCategory = new URLSearchParams(location.search).get('category');
  if (requestedCategory && Array.from(category.options).some(option => option.value === requestedCategory)) {
    category.value = requestedCategory;
    applyFilters();
  } else update();
})();
