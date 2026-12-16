function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency', currency: 'RUB', maximumFractionDigits: 2,
  }).format(price);
}
function calculateDiscount(price, percent) {
  if (!Number.isFinite(price) || price < 0 || !Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new RangeError('Цена должна быть неотрицательной, скидка — от 0 до 100%.');
  }
  return Math.round(price * percent / 100 * 100) / 100;
}

function getProductStatus(item) {
  const canOrder = item.isActive === true && item.stock > 0;
  if (canOrder) return 'В наличии';
  if (!item.isActive) return 'Снят с продажи';
  return 'Нет в наличии';
}

function getShortDescription(item) {
  return `${item.shortTitle} — ${formatPrice(item.price)}. ${getProductStatus(item)}.`;
}
const priceExample = { ...products.ps5, discountPercent: 10 };
const discountAmount = calculateDiscount(priceExample.price, priceExample.discountPercent);
const discountedPrice = priceExample.price - discountAmount;
console.group('Расчёт стоимости товара');
console.log('Объект товара:', priceExample);
console.log('Цена:', formatPrice(priceExample.price));
console.log('Скидка:', formatPrice(discountAmount));
console.log('Цена со скидкой:', formatPrice(discountedPrice));
console.log('Статус:', getProductStatus(priceExample));
console.log('Краткое описание:', getShortDescription(priceExample));
console.groupEnd();
const orderDialog = document.getElementById('order-dialog');
const orderForm = document.getElementById('order-form');
const selectedProductInput = document.getElementById('selected-product');
const successMessage = document.getElementById('success-message');
let orderTrigger = null;
document.querySelectorAll('[data-product]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!orderDialog || !selectedProductInput) return;
    orderTrigger = button;
    if (successMessage) successMessage.hidden = true;
    selectedProductInput.value = button.dataset.product;
    orderDialog.showModal();
  });
});
document.getElementById('close-order-dialog')?.addEventListener('click', () => orderDialog?.close());
orderDialog?.addEventListener('close', () => orderTrigger?.focus());
orderForm?.addEventListener('input', (event) => {
  event.target.removeAttribute('aria-invalid');
  if (successMessage) successMessage.hidden = true;
});
orderForm?.addEventListener('reset', () => {
  orderForm.querySelectorAll('[aria-invalid]').forEach((field) => field.removeAttribute('aria-invalid'));
  if (successMessage) successMessage.hidden = true;
});
orderForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = Array.from(orderForm.elements).filter((field) => field.willValidate);
  fields.forEach((field) => {
    if (field.validity.valid) field.removeAttribute('aria-invalid');
    else field.setAttribute('aria-invalid', 'true');
  });
  if (!orderForm.reportValidity()) return;
  orderForm.reset();
  orderDialog?.close();
  if (successMessage) {
    successMessage.hidden = false;
    successMessage.focus();
  }
});

(() => {
  const button = document.querySelector('.scroll-top');
  if (!button) return;
  const updateScrollTop = () => {
    const visible = window.scrollY > 0;
    button.classList.toggle('scroll-top--visible', visible);
    button.inert = !visible;
    button.tabIndex = visible ? 0 : -1;
    button.setAttribute('aria-hidden', String(!visible));
  };
  window.addEventListener('scroll', updateScrollTop, { passive: true });
  window.addEventListener('pageshow', updateScrollTop);
  updateScrollTop();
})();
