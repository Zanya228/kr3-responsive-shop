(() => {
  const widget = document.createElement('div');
  widget.className = 'chat-widget';
  widget.innerHTML = `
    <section class="chat-panel" id="chat-panel" role="region" aria-labelledby="chat-title" aria-hidden="true" inert>
      <header class="chat-heading">
        <span class="chat-avatar" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 13v-2a8 8 0 0 1 16 0v2M3 12h4v7H3zM17 12h4v7h-4zM17 19c0 2-2 2-5 2"/></svg></span>
        <div><h2 id="chat-title">Помощник Техника.есть</h2><p>Автоматические подсказки</p></div>
        <button class="chat-close" id="chat-close" type="button" aria-label="Закрыть чат">×</button>
      </header>
      <div class="chat-messages" id="chat-messages" role="log" aria-label="Переписка с помощником" aria-live="polite" aria-relevant="additions"></div>
      <div class="chat-quick" aria-label="Быстрые вопросы">
        <button type="button">Как заказать?</button><button type="button">Доставка</button><button type="button">Бонусы</button><button type="button">Каталог</button>
      </div>
      <form class="chat-form" id="chat-form">
        <label class="chat-sr-only" for="chat-input">Ваш вопрос</label>
        <input id="chat-input" type="text" placeholder="Задайте вопрос…" maxlength="500" autocomplete="off" required>
        <button class="chat-send" type="submit" aria-label="Отправить сообщение" title="Отправить"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 3-6 18-4-8-8-4 18-6ZM11 13l10-10"/></svg></button>
      </form>
    </section>
    <button class="chat-launcher" id="chat-launcher" type="button" aria-label="Открыть чат с помощником" aria-controls="chat-panel" aria-expanded="false" title="Чат с помощником">
      <svg class="chat-launcher__bubble" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11a8 8 0 0 1-8 8H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4Z"/><path d="M7 8h10M7 12h7"/></svg>
      <span class="chat-launcher__cross" aria-hidden="true">×</span>
      <span class="chat-unread" id="chat-unread" hidden aria-hidden="true">1</span>
    </button>`;
  document.body.append(widget);
  const panel = document.getElementById('chat-panel');
  const launcher = document.getElementById('chat-launcher');
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('chat-messages');
  let open = false;
  let busy = false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function scrollMessages() { messages.scrollTop = messages.scrollHeight; }
  function setOpen(value) {
    open = value;
    widget.classList.toggle('chat-widget--open', open);
    panel.inert = !open;
    panel.setAttribute('aria-hidden', String(!open));
    launcher.setAttribute('aria-expanded', String(open));
    launcher.setAttribute('aria-label', open ? 'Закрыть чат' : 'Открыть чат с помощником');
    document.getElementById('chat-unread').hidden = true;
    if (open) { input.focus({ preventScroll: true }); scrollMessages(); }
    else launcher.focus({ preventScroll: true });
  }
  function appendMessage(text, author, link) {
    const node = document.createElement('div');
    node.className = `chat-message chat-message--${author}`;
    const name = document.createElement('span'); name.className = 'chat-message__author';
    name.textContent = author === 'user' ? 'Вы' : 'Помощник';
    const content = document.createElement('p'); content.textContent = text;
    node.append(name, content);
    if (link) { const anchor = document.createElement('a'); anchor.href = link.href; anchor.textContent = link.label; node.append(anchor); }
    messages.append(node);
    while (messages.children.length > 40) messages.firstElementChild.remove();
    if (!reduced.matches) node.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 250, easing: 'ease-out' });
    scrollMessages();
  }
  function answer(question) {
    const q = question.toLocaleLowerCase('ru');
    if (/достав|получ|самовывоз/.test(q)) return { text: 'Условия доставки зависят от города и товара. Укажите город и удобный способ получения в заявке — там же можно задать вопросы о доставке.', link: { href: 'order.html', label: 'Уточнить доставку' } };
    if (/бонус|лояль|скидк|баланс/.test(q)) return { text: 'В клубе Техника.есть начисляется 3% бонусами за новые заказы. 1 бонус = 1 ₽, а списать можно до 20% стоимости следующего заказа.', link: { href: 'loyalty.html', label: 'Программа лояльности' } };
    if (/заказ|купить|корзин|оформ/.test(q)) return { text: 'Откройте каталог, добавьте товары в корзину и нажмите «Оформить заказ». Сохранённые заказы появятся в личном кабинете. Для вопросов о товаре можно оставить заявку.', link: { href: 'catalog.html', label: 'Перейти в каталог' } };
    if (/избран|сердеч/.test(q)) return { text: 'Нажмите сердечко в карточке товара — он появится в избранном. Открыть список можно по значку сердечка в шапке.', link: { href: 'favorites.html', label: 'Открыть избранное' } };
    if (/профил|кабинет|данны/.test(q)) return { text: 'В личном кабинете можно сохранить имя, e-mail и телефон. Они будут подставляться в заявку. Там же находится история заказов.', link: { href: 'account.html', label: 'Личный кабинет' } };
    if (/каталог|товар|ноутбук|телевизор|наушник|пылесос|консол/.test(q)) return { text: 'В каталоге есть электроника и техника для дома. Поиск работает по мере ввода, а категория, цена и сортировка применяются кнопкой «Применить». Нажмите карточку, чтобы увидеть характеристики.', link: { href: 'catalog.html', label: 'Выбрать товар' } };
    if (/контакт|телефон|почт|связ|оператор|человек|возврат|гарант/.test(q)) return { text: 'Способы связи и информация об обращениях собраны на странице контактов. Для подробного вопроса укажите модель товара и номер заказа, если он уже есть.', link: { href: 'contacts.html', label: 'Контакты магазина' } };
    if (/привет|здравств|спасибо/.test(q)) return { text: 'Рад помочь! Могу подсказать, где найти товар, как оформить заказ и как работают бонусы. Выберите тему ниже или напишите вопрос.' };
    return { text: 'Я подсказываю по каталогу, заказам, доставке, избранному и бонусам. Для подробного вопроса о конкретном товаре воспользуйтесь формой заявки.', link: { href: 'order.html', label: 'Задать подробный вопрос' } };
  }
  function send(text) {
    const value = text.trim().slice(0, 500);
    if (!value || busy) return;
    busy = true;
    appendMessage(value, 'user'); input.value = '';
    widget.querySelectorAll('.chat-quick button, .chat-send').forEach(button => { button.disabled = true; });
    const typing = document.createElement('div'); typing.className = 'chat-typing'; typing.setAttribute('role', 'status'); typing.setAttribute('aria-label', 'Помощник готовит ответ');
    typing.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';
    messages.append(typing); scrollMessages();
    setTimeout(() => {
      typing.remove(); const reply = answer(value); appendMessage(reply.text, 'assistant', reply.link);
      busy = false; widget.querySelectorAll('.chat-quick button, .chat-send').forEach(button => { button.disabled = false; });
      if (!open) {
        document.getElementById('chat-unread').hidden = false;
        launcher.setAttribute('aria-label', 'Открыть чат с помощником. Новое сообщение');
      }
    }, 850);
  }
  launcher.addEventListener('click', () => setOpen(!open));
  document.getElementById('chat-close').addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); setOpen(false); } });
  document.getElementById('chat-form').addEventListener('submit', event => { event.preventDefault(); send(input.value); });
  widget.querySelectorAll('.chat-quick button').forEach(button => button.addEventListener('click', () => send(button.textContent)));
  appendMessage('Здравствуйте! Я помощник магазина. Подскажу, где найти товар, как оформить заказ и как использовать бонусы. С чего начнём?', 'assistant');
})();
