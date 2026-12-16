(() => {
  const extra = {
    ps5: 'консоль консоли playstation приставка игры', laptop: 'ноутбук ноутбуки компьютер компьютеры работа учеба',
    airpods: 'наушники наушник музыка аудио apple', tv: 'телевизор телевизоры экран кино',
    grinder: 'мясорубка мясорубки кухня фарш', washer: 'стиральная машина стиральные машины стирка белье',
    vacuum: 'пылесос пылесосы уборка дом', fridge: 'холодильник холодильники продукты кухня', robot: 'робот пылесос пылесосы уборка дом',
  };
  const documents = Object.entries(products).map(([id, item]) => ({
    title: item.title, text: item.description, kind: 'Товар', href: `product.html?id=${encodeURIComponent(id)}`,
    image: item.image, price: item.price, content: `${item.description} ${item.specs.map(([key, value]) => `${key}: ${value}`).join('. ')}`, keywords: `${extra[id] || ''} ${item.price} ${item.specs.flat().join(' ')}`,
  }));
  documents.push(...siteSearchIndex);
  const normalize = value => value.toLocaleLowerCase('ru').replaceAll('ё', 'е');
  function find(query) {
    const words = normalize(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    if (!words.length) return [];
    return documents.map(doc => {
      const title = normalize(doc.title);
      const corpus = normalize(`${doc.title} ${doc.text} ${doc.content || ''} ${doc.keywords}`);
      const score = words.every(word => corpus.includes(word)) ? words.reduce((sum, word) => sum + (title.includes(word) ? 20 : 2), 0) + (title.includes(normalize(query).trim()) ? 30 : 0) : 0;
      return { doc, score };
    }).filter(result => result.score > 0).sort((a, b) => b.score - a.score).map(({ doc }) => {
      const source = doc.content || doc.text;
      const positions = words.map(word => normalize(source).indexOf(word)).filter(index => index >= 0);
      const match = positions.length ? Math.min(...positions) : 0;
      let start = Math.max(0, match - 50);
      if (start > 0) { const space = source.indexOf(' ', start); if (space !== -1 && space < match) start = space + 1; }
      const end = Math.min(source.length, start + 230);
      return { ...doc, excerpt: `${start ? '…' : ''}${source.slice(start, end).trim()}${end < source.length ? '…' : ''}` };
    });
  }
  function resultLink(doc, compact) {
    const link = document.createElement('a'); link.className = compact ? 'site-search-suggestion' : 'site-search-result'; link.href = doc.href;
    if (doc.image) {
      const image = document.createElement('img'); image.src = doc.image; image.alt = ''; image.width = compact ? 44 : 84; image.height = compact ? 44 : 84; image.loading = 'lazy'; link.append(image);
    }
    const content = document.createElement('span'); content.className = 'site-search-result__content';
    const type = document.createElement('span'); type.className = 'site-search-result__kind'; type.textContent = doc.kind;
    const title = document.createElement('strong'); title.textContent = doc.title;
    const text = document.createElement('span'); text.className = 'site-search-result__text';
    text.textContent = compact ? (doc.price !== undefined ? formatPrice(doc.price) : (doc.excerpt || doc.text).slice(0, 95)) : (doc.excerpt || doc.text);
    content.append(type, title, text);
    if (!compact && doc.price !== undefined) { const price = document.createElement('b'); price.className = 'site-search-result__price'; price.textContent = formatPrice(doc.price); content.append(price); }
    link.append(content); return link;
  }
  const form = document.createElement('form'); form.className = 'site-search'; form.action = 'search.html'; form.method = 'get'; form.role = 'search';
  form.innerHTML = `<label class="site-search__label" for="site-search-input">Поиск по сайту</label><div class="site-search__field"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg><input id="site-search-input" type="search" name="q" placeholder="Поиск по всему сайту" maxlength="120" autocomplete="off" required aria-controls="site-search-suggestions"><button class="site-search__submit" type="submit">Найти</button></div><div class="site-search-dropdown" id="site-search-suggestions" hidden><p id="site-search-suggestion-status" role="status"></p><ul id="site-search-suggestion-list"></ul><a class="site-search-all" id="site-search-all" href="search.html">Все результаты</a></div>`;
  document.querySelector('.site-header__inner').append(form);
  const input = document.getElementById('site-search-input');
  const dropdown = document.getElementById('site-search-suggestions');
  const list = document.getElementById('site-search-suggestion-list');
  function suggest() {
    const query = input.value.trim();
    if (!query) { dropdown.hidden = true; return; }
    const results = find(query); list.replaceChildren();
    document.getElementById('site-search-suggestion-status').textContent = results.length ? `Найдено: ${results.length}` : 'Ничего не найдено. Попробуйте другой запрос.';
    results.slice(0, 5).forEach(doc => { const li = document.createElement('li'); li.append(resultLink(doc, true)); list.append(li); });
    const all = document.getElementById('site-search-all'); all.href = `search.html?q=${encodeURIComponent(query)}`; all.hidden = results.length === 0;
    dropdown.hidden = false;
  }
  input.addEventListener('input', suggest);
  input.addEventListener('focus', () => { if (input.value.trim()) suggest(); });
  form.addEventListener('submit', event => { input.value = input.value.trim(); if (!input.value) { event.preventDefault(); input.focus(); } dropdown.hidden = true; });
  form.addEventListener('keydown', event => {
    if (event.key === 'Escape') { input.focus(); dropdown.hidden = true; return; }
    if (!['ArrowDown', 'ArrowUp'].includes(event.key) || dropdown.hidden) return;
    const links = Array.from(dropdown.querySelectorAll('a:not([hidden])'));
    if (!links.length) return;
    event.preventDefault();
    const index = links.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') links[(index + 1) % links.length].focus();
    else if (index <= 0) input.focus();
    else links[index - 1].focus();
  });
  document.addEventListener('pointerdown', event => { if (!form.contains(event.target)) dropdown.hidden = true; });
  form.addEventListener('focusout', () => requestAnimationFrame(() => { if (!form.contains(document.activeElement)) dropdown.hidden = true; }));
  function openAnswer() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (target?.tagName === 'DETAILS') {
      target.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }));
    }
  }
  openAnswer();
  window.addEventListener('hashchange', openAnswer);
  const resultsContainer = document.getElementById('site-search-results');
  if (resultsContainer) {
    const query = (new URLSearchParams(location.search).get('q') || '').slice(0, 120).trim(); input.value = query;
    const results = find(query);
    document.title = query ? `Поиск: ${query} — Техника.есть` : 'Поиск по сайту — Техника.есть';
    function render(kind = 'all') {
      const filtered = results.filter(doc => kind === 'all' || (kind === 'products' ? doc.kind === 'Товар' : doc.kind !== 'Товар'));
      resultsContainer.replaceChildren();
      filtered.forEach(doc => resultsContainer.append(resultLink(doc, false)));
      document.getElementById('site-search-summary').textContent = query ? `По запросу «${query}» найдено: ${filtered.length}` : 'Ищите по всему сайту: товарам, характеристикам, контактам, условиям программы и ответам на вопросы.';
      document.getElementById('site-search-empty').hidden = filtered.length > 0;
      document.getElementById('site-search-heading').hidden = filtered.length === 0;
      document.querySelectorAll('[data-search-kind]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.searchKind === kind)));
      if (query && !filtered.length) {
        document.getElementById('site-search-empty-title').textContent = 'Ничего не найдено';
        document.getElementById('site-search-empty-text').textContent = results.length ? 'В этом типе результатов совпадений нет. Выберите «Всё на сайте» или измените запрос.' : 'Попробуйте другое слово, название товара, характеристику или тему вопроса.';
      }
    }
    document.querySelectorAll('[data-search-kind]').forEach(button => button.addEventListener('click', () => render(button.dataset.searchKind)));
    render();
  }
})();
