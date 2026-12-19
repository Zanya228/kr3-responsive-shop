import { products } from "../data/products.js";

export function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function validCart(value) {
  return Object.fromEntries(
    Object.entries(value && typeof value === "object" ? value : {}).filter(
      ([id, n]) =>
        Object.hasOwn(products, id) && Number.isInteger(n) && n > 0 && n <= 99,
    ),
  );
}
export function validFavorites(value) {
  return Array.isArray(value)
    ? [...new Set(value.filter((id) => Object.hasOwn(products, id)))]
    : [];
}
export function validProfile(value) {
  return value &&
    typeof value.name === "string" &&
    typeof value.email === "string"
    ? {
        name: value.name,
        email: value.email,
        phone: typeof value.phone === "string" ? value.phone : "",
      }
    : null;
}
export function validOrders(value) {
  return Array.isArray(value)
    ? value
        .filter(
          (order) =>
            order &&
            typeof order.id === "string" &&
            Number.isFinite(order.total) &&
            Array.isArray(order.items),
        )
        .slice(0, 20)
    : [];
}
export function validLoyalty(value) {
  return {
    joined: value?.joined === true,
    points:
      value?.joined === true &&
      Number.isSafeInteger(value.points) &&
      value.points >= 0
        ? value.points
        : 0,
  };
}
export function cartPricing(cart, loyalty, useBonuses = false) {
  const subtotal = Object.entries(cart).reduce(
    (sum, [id, quantity]) => sum + products[id].price * quantity,
    0,
  );
  const pointsSpent =
    loyalty.joined && useBonuses
      ? Math.min(loyalty.points, Math.floor(subtotal * 0.2))
      : 0;
  const total = subtotal - pointsSpent;
  return {
    subtotal,
    total,
    pointsSpent,
    pointsEarned: loyalty.joined ? Math.floor(total * 0.03) : 0,
  };
}
