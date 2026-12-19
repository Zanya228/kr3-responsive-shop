export function formatPrice(price) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 2,
  }).format(price);
}
export function calculateDiscount(price, percent) {
  if (
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isFinite(percent) ||
    percent < 0 ||
    percent > 100
  ) {
    throw new RangeError(
      "Цена должна быть неотрицательной, скидка — от 0 до 100%.",
    );
  }
  return Math.round(((price * percent) / 100) * 100) / 100;
}

export function getProductStatus(item) {
  const canOrder = item.isActive === true && item.stock > 0;
  if (canOrder) return "В наличии";
  if (!item.isActive) return "Снят с продажи";
  return "Нет в наличии";
}

export function getShortDescription(item) {
  return `${item.shortTitle} — ${formatPrice(item.price)}. ${getProductStatus(item)}.`;
}
