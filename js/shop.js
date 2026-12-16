(() => {
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  const savedCart = read('tech-shop-cart', {});
  let cart = Object.fromEntries(Object.entries(savedCart && typeof savedCart === 'object' ? savedCart : {}).filter(([id, n]) => Object.hasOwn(products, id) && Number.isInteger(n) && n > 0 && n <= 99));
  const savedProfile = read('tech-shop-profile', null);
  let profile = savedProfile && typeof savedProfile.name === 'string' && typeof savedProfile.email === 'string' ? savedProfile : null;
  const savedOrders = read('tech-shop-orders', []);
  let orders = Array.isArray(savedOrders) ? savedOrders.filter(o => o && typeof o.id === 'string' && typeof o.total === 'number' && Array.isArray(o.items)).slice(0, 20) : [];
  const savedLoyalty = read('tech-shop-loyalty', null);
  const loyalty = {
    joined: savedLoyalty?.joined === true,
    points: savedLoyalty?.joined === true && Number.isSafeInteger(savedLoyalty.points) && savedLoyalty.points >= 0 ? savedLoyalty.points : 0,
  };
  const actions = document.createElement('div');
  actions.className = 'shop-actions';
  actions.innerHTML = '<a class="header-icon" id="open-favorites" href="favorites.html" aria-label="Избранное" title="Избранное"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg></a><a class="header-icon" id="open-account" href="account.html" aria-label="Личный кабинет" title="Личный кабинет"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg></a><button class="header-icon theme-toggle" id="toggle-theme" type="button" aria-label="Включить тёмную тему" aria-pressed="false" title="Включить тёмную тему"><svg class="theme-toggle__moon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg><svg class="theme-toggle__sun" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button><button class="button button--primary cart-icon-button" id="open-cart" type="button" aria-label="Корзина, товаров: 0" title="Корзина"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 3h2l2.4 12h11.2l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span class="cart-icon-button__count" id="cart-count" aria-hidden="true">0</span></button>';
  document.querySelector('.site-header__inner').append(actions);
  const shell = document.createElement('div');
  shell.innerHTML = `
    <p class="shop-notice" id="shop-notice" role="status" hidden></p>
    <dialog class="shop-dialog" id="cart-dialog" aria-labelledby="cart-title">
      <div class="shop-dialog__heading"><h2 id="cart-title">Корзина</h2><button class="button shop-dialog__close" type="button" data-close aria-label="Закрыть корзину"><span aria-hidden="true">×</span></button></div>
      <div id="cart-items"></div>
      <div class="cart-bonuses" id="cart-bonuses" hidden>
        <label><input id="cart-use-bonuses" type="checkbox"> Использовать бонусы</label>
        <span id="cart-bonus-balance"></span>
      </div>
      <div class="cart-summary">
        <p class="cart-bonus-detail" id="cart-bonus-detail" aria-live="polite"></p>
        <p class="cart-total" id="cart-total" aria-live="polite"></p>
        <button class="button button--primary" id="cart-checkout" type="button">Оформить заказ</button>
      </div>
      <p id="cart-feedback" role="status"></p>
    </dialog>
`;
  document.body.append(shell);
  const notice = document.getElementById('shop-notice');
  let noticeTimer;
  function notify(message) {
    clearTimeout(noticeTimer); notice.textContent = message; notice.hidden = false;
    noticeTimer = setTimeout(() => { notice.hidden = true; }, 4000);
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { notify('Не удалось сохранить данные. Изменения действуют до закрытия страницы.'); return false; }
  }
  const cartDialog = document.getElementById('cart-dialog');
  const cartButton = document.getElementById('open-cart');
  function updateCount() {
    const count = Object.values(cart).reduce((a, b) => a + b, 0);
    document.getElementById('cart-count').textContent = count;
    cartButton.setAttribute('aria-label', `Корзина, товаров: ${count}`);
  }
  function element(tag, text, className) {
    const node = document.createElement(tag); node.textContent = text;
    if (className) node.className = className; return node;
  }
  function cartPricing() {
    const subtotal = Object.entries(cart).reduce((sum, [id, quantity]) => sum + products[id].price * quantity, 0);
    const pointsSpent = loyalty.joined && document.getElementById('cart-use-bonuses').checked ? Math.min(loyalty.points, Math.floor(subtotal * 0.2)) : 0;
    const total = subtotal - pointsSpent;
    return { subtotal, total, pointsSpent, pointsEarned: loyalty.joined ? Math.floor(total * 0.03) : 0 };
  }
  function updateCartSummary() {
    const price = cartPricing();
    const available = loyalty.joined && loyalty.points > 0 && price.subtotal > 0;
    document.getElementById('cart-bonuses').hidden = !available;
    document.getElementById('cart-use-bonuses').disabled = !available;
    document.getElementById('cart-bonus-balance').textContent = `Доступно: ${loyalty.points} бонусов. Можно списать до ${Math.min(loyalty.points, Math.floor(price.subtotal * 0.2))}.`;
    document.getElementById('cart-bonus-detail').textContent = loyalty.joined && price.subtotal > 0 ? `${price.pointsSpent ? `Списываем: ${price.pointsSpent} бонусов. ` : ''}Начислим: ${price.pointsEarned} бонусов.` : '';
    document.getElementById('cart-total').textContent = `Итого: ${formatPrice(price.total)}`;
    document.getElementById('cart-checkout').disabled = price.subtotal === 0;
  }
  function renderLoyalty() {
    const balance = document.getElementById('loyalty-balance');
    if (balance) balance.textContent = new Intl.NumberFormat('ru-RU').format(loyalty.points);
    const join = document.getElementById('join-loyalty');
    if (join) { join.disabled = loyalty.joined; join.textContent = loyalty.joined ? 'Вы в клубе' : 'Стать участником'; }
    const status = document.getElementById('loyalty-status');
    if (status) status.textContent = loyalty.joined ? 'Программа подключена. Бонусы начислятся за ваш следующий заказ.' : 'Участие бесплатное. Подключение — в одно нажатие.';
    const account = document.getElementById('account-loyalty');
    if (account) account.textContent = loyalty.joined ? `Ваш баланс: ${loyalty.points} бонусов` : 'Программа лояльности';
  }
  document.getElementById('cart-use-bonuses').addEventListener('change', updateCartSummary);
  document.getElementById('join-loyalty')?.addEventListener('click', () => {
    loyalty.joined = true;
    const stored = save('tech-shop-loyalty', loyalty);
    renderLoyalty();
    if (!stored) document.getElementById('loyalty-status').textContent = 'Не удалось сохранить участие в браузере. Попробуйте ещё раз после обновления страницы.';
  });
  function renderCart() {
    const list = document.getElementById('cart-items'); list.replaceChildren(); let total = 0;
    for (const [id, quantity] of Object.entries(cart)) {
      const item = products[id]; total += item.price * quantity;
      const row = element('div', '', 'cart-item');
      const link = element('a', '', 'cart-item__product');
      link.href = `product.html?id=${encodeURIComponent(id)}`;
      const image = document.createElement('img');
      image.className = 'cart-item__image';
      image.src = `${item.image.replace(/\.[^.]+$/, '')}-320.webp`;
      image.alt = '';
      image.width = 80;
      image.height = 80;
      image.decoding = 'async';
      link.append(image, element('span', item.shortTitle));
      row.append(link);
      row.append(element('p', `${formatPrice(item.price)} × ${quantity} = ${formatPrice(item.price * quantity)}`));
      const controls = element('div', '', 'cart-item__controls');
      for (const [action, label] of [['decrease', '−'], ['increase', '+'], ['remove', 'Удалить']]) {
        const button = element('button', label, 'button button--secondary'); button.type = 'button';
        button.dataset.cartAction = action; button.dataset.id = id;
        button.setAttribute('aria-label', `${action === 'increase' ? 'Увеличить количество' : action === 'decrease' ? 'Уменьшить количество' : 'Удалить'}: ${item.shortTitle}`);
        if (action === 'increase') button.disabled = quantity >= 99;
        controls.append(button);
      }
      row.append(controls); list.append(row);
    }
    if (!Object.keys(cart).length) list.append(element('p', 'Корзина пуста. Добавьте товары из каталога.'));
    updateCartSummary();
    updateCount();
  }
  function renderAccount() {
    if (!document.getElementById('profile-form')) return;
    document.getElementById('profile-name').value = profile?.name || '';
    document.getElementById('profile-email').value = profile?.email || '';
    document.getElementById('profile-phone').value = profile?.phone || '';
    document.getElementById('profile-greeting').textContent = profile ? `Здравствуйте, ${profile.name}!` : 'Ваш профиль';
    document.getElementById('profile-status').textContent = profile ? `Здравствуйте, ${profile.name}!` : 'Профиль пока не заполнен.';
    document.getElementById('profile-logout').hidden = !profile;
    const history = document.getElementById('order-history'); history.replaceChildren();
    if (!orders.length) history.append(element('p', 'Заказов пока нет.'));
    orders.forEach(order => {
      const row = element('div', '', 'cart-item');
      row.append(element('strong', `Заказ №${order.id} — ${formatPrice(order.total)}`));
      row.append(element('p', order.items.map(i => `${i.title} × ${i.quantity}`).join(', ')));
      if (order.pointsEarned || order.pointsSpent) row.append(element('p', `Бонусы: начислено ${order.pointsEarned || 0}, списано ${order.pointsSpent || 0}.`));
      row.append(element('p', 'Статус: заказ сохранён в браузере')); history.append(row);
    });
  }
  function open(dialog, trigger) {
    dialog.showModal();
    dialog.addEventListener('close', () => trigger.focus(), { once: true });
  }
  cartButton.addEventListener('click', () => { renderCart(); open(cartDialog, cartButton); });
  shell.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
  const addButton = (container, id) => {
    if (!Object.hasOwn(products, id) || container.querySelector('[data-add-cart]')) return;
    const button = element('button', 'Добавить в корзину', 'button button--primary'); button.type = 'button'; button.dataset.addCart = id; container.append(button);
  };
  document.querySelectorAll('.product-card').forEach(card => {
    const link = card.querySelector('a[href*="product.html"]');
    const id = card.dataset.id || (link ? new URL(link.href).searchParams.get('id') : null);
    if (id) addButton(card.querySelector('.product-card__actions') || card, id);
  });
  const savedFavorites = read('tech-shop-favorites', []);
  const favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites.filter(id => Object.hasOwn(products, id)) : []);
  function updateFavorites() {
    document.querySelectorAll('[data-favorite]').forEach(button => {
      const id = button.dataset.favorite;
      const selected = favorites.has(id);
      button.setAttribute('aria-pressed', String(selected));
      button.setAttribute('aria-label', `${selected ? 'Убрать из избранного' : 'Добавить в избранное'}: ${products[id].shortTitle}`);
      button.title = selected ? 'Убрать из избранного' : 'Добавить в избранное';
    });
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-favorite]');
    if (!button) return;
    const id = button.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    save('tech-shop-favorites', [...favorites]);
    updateFavorites();
    document.dispatchEvent(new CustomEvent('shop:favorites-changed', { detail: [...favorites] }));
  });
  updateFavorites();
  const productActions = document.querySelector('.product-details__actions');
  if (productActions) {
    const id = new URLSearchParams(location.search).get('id');
    addButton(productActions, Object.hasOwn(products, id) ? id : 'ps5');
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-add-cart]'); if (!button) return;
    const id = button.dataset.addCart;
    if ((cart[id] || 0) >= 99) { notify('Максимум 99 единиц одного товара.'); return; }
    cart[id] = (cart[id] || 0) + 1; const stored = save('tech-shop-cart', cart); updateCount();
    if (stored) notify(`${products[id].shortTitle} — добавлено в корзину`);
  });
  document.getElementById('cart-items').addEventListener('click', event => {
    const button = event.target.closest('[data-cart-action]'); if (!button) return;
    const { id, cartAction } = button.dataset;
    if (cartAction === 'remove' || cartAction === 'decrease' && cart[id] === 1) delete cart[id];
    else cart[id] += cartAction === 'increase' ? 1 : -1;
    save('tech-shop-cart', cart); renderCart();
    const next = document.querySelector(`[data-cart-action="${cartAction}"][data-id="${id}"]`);
    (next || cartDialog.querySelector('[data-close]')).focus();
  });
  document.getElementById('cart-checkout').addEventListener('click', () => {
    if (!Object.keys(cart).length) return;
    const items = Object.entries(cart).map(([id, quantity]) => ({ title: products[id].shortTitle, quantity, price: products[id].price }));
    const price = cartPricing();
    const order = { id: Date.now().toString(36).toUpperCase(), items, ...price };
    if (loyalty.joined) {
      loyalty.points = loyalty.points - price.pointsSpent + price.pointsEarned;
      save('tech-shop-loyalty', loyalty);
    }
    orders = [order, ...orders].slice(0, 20); save('tech-shop-orders', orders);
    cart = {}; save('tech-shop-cart', cart); renderCart(); renderAccount(); renderLoyalty();
    document.getElementById('cart-feedback').textContent = `Заказ №${order.id} сохранён в браузере и доступен в личном кабинете. Оплата не списывалась.`;
    cartDialog.querySelector('[data-close]').focus();
  });
  document.getElementById('profile-form')?.addEventListener('submit', event => {
    event.preventDefault(); const name = document.getElementById('profile-name').value.trim();
    const email = document.getElementById('profile-email').value.trim();
    if (name.length < 2) { document.getElementById('profile-name').focus(); return; }
    const phone = document.getElementById('profile-phone').value.trim();
    profile = { name, email, phone };
    const stored = save('tech-shop-profile', profile);
    renderAccount();
    document.getElementById('profile-status').textContent = stored ? 'Данные сохранены.' : 'Не удалось сохранить данные в браузере.';
  });
  document.getElementById('profile-logout')?.addEventListener('click', () => { profile = null; save('tech-shop-profile', null); renderAccount(); document.getElementById('profile-name').focus(); });
  function prefillContactFields() {
    if (!profile) return;
    for (const [id, value] of [['order-name', profile.name], ['order-email', profile.email], ['order-phone', profile.phone]]) {
      const field = document.getElementById(id);
      if (field && !field.value && value) field.value = value;
    }
  }
  prefillContactFields();
  document.addEventListener('click', event => { if (event.target.closest('[data-product]')) prefillContactFields(); });
  for (const [id, filename] of [['open-favorites', 'favorites.html'], ['open-account', 'account.html']]) {
    if (location.pathname.endsWith('/' + filename)) document.getElementById(id).setAttribute('aria-current', 'page');
  }
  const header = document.querySelector('.site-header');
  const measureHeader = () => document.documentElement.style.setProperty('--sticky-offset', `${header.offsetHeight + 16}px`);
  new ResizeObserver(measureHeader).observe(header); measureHeader();
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function reveal(card) {
    if (reduceMotion.matches || card.hidden) return;
    card.getAnimations().forEach(animation => animation.cancel());
    card.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 450, easing: 'ease-out' });
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { reveal(entry.target); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.catalog-layout .product-card').forEach(card => observer.observe(card));
  document.addEventListener('catalog:revealed', event => event.detail.forEach(card => { observer.unobserve(card); observer.observe(card); }));
  updateCount(); renderAccount(); renderLoyalty();
})();
