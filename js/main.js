// Один обработчик для модального окна и отдельной страницы заявки.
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
  fields.forEach((field) => field.toggleAttribute('aria-invalid', !field.validity.valid));
  fields.filter((field) => !field.validity.valid).forEach((field) => field.setAttribute('aria-invalid', 'true'));
  if (!orderForm.reportValidity()) return;
  orderForm.reset();
  orderDialog?.close();
  if (successMessage) {
    successMessage.hidden = false;
    successMessage.focus();
  }
});
