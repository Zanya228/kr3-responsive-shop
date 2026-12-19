import { useEffect, useRef, useState } from "react";
import { useShop } from "./ShopProvider.jsx";
import { products } from "../data/products.js";
import { formatPrice } from "../lib/product.js";
import { cartPricing } from "../lib/storage.js";

export function Cart() {
  const {
    cart,
    loyalty,
    cartOpen,
    setCartOpen,
    cartFeedback,
    changeCart,
    checkout,
  } = useShop();
  const [useBonuses, setUseBonuses] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (cartOpen && !dialog.open) dialog.showModal();
    else if (!cartOpen && dialog.open) dialog.close();
  }, [cartOpen]);
  const price = cartPricing(cart, loyalty, useBonuses);
  const available = loyalty.joined && loyalty.points > 0 && price.subtotal > 0;
  return (
    <dialog
      className="shop-dialog"
      id="cart-dialog"
      aria-labelledby="cart-title"
      ref={ref}
      onClose={() => setCartOpen(false)}
      onCancel={() => setCartOpen(false)}
    >
      <div className="shop-dialog__heading">
        <h2 id="cart-title">Корзина</h2>
        <button
          className="button shop-dialog__close"
          type="button"
          data-close
          aria-label="Закрыть корзину"
          onClick={() => setCartOpen(false)}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div id="cart-items">
        {Object.entries(cart).map(([id, quantity]) => (
          <div className="cart-item" key={id}>
            <a className="cart-item__product" href={`product.html?id=${id}`}>
              <img
                className="cart-item__image"
                src={products[id].image.replace(/\.[^.]+$/, "-320.webp")}
                alt=""
                width="80"
                height="80"
                decoding="async"
              />
              <span>{products[id].shortTitle}</span>
            </a>
            <p>
              {formatPrice(products[id].price)} × {quantity} ={" "}
              {formatPrice(products[id].price * quantity)}
            </p>
            <div className="cart-item__controls">
              {[
                ["decrease", "−"],
                ["increase", "+"],
                ["remove", "Удалить"],
              ].map(([action, label]) => (
                <button
                  key={action}
                  className="button button--secondary"
                  type="button"
                  data-cart-action={action}
                  data-id={id}
                  aria-label={`${action === "increase" ? "Увеличить количество" : action === "decrease" ? "Уменьшить количество" : "Удалить"}: ${products[id].shortTitle}`}
                  disabled={action === "increase" && quantity >= 99}
                  onClick={() => changeCart(id, action)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ))}
        {!Object.keys(cart).length && (
          <p>Корзина пуста. Добавьте товары из каталога.</p>
        )}
      </div>
      <div className="cart-bonuses" id="cart-bonuses" hidden={!available}>
        <label>
          <input
            id="cart-use-bonuses"
            type="checkbox"
            checked={useBonuses}
            disabled={!available}
            onChange={(e) => setUseBonuses(e.target.checked)}
          />{" "}
          Использовать бонусы
        </label>
        <span id="cart-bonus-balance">
          Доступно: {loyalty.points} бонусов. Можно списать до{" "}
          {Math.min(loyalty.points, Math.floor(price.subtotal * 0.2))}.
        </span>
      </div>
      <div className="cart-summary">
        <p
          className="cart-bonus-detail"
          id="cart-bonus-detail"
          aria-live="polite"
        >
          {loyalty.joined && price.subtotal > 0
            ? `${price.pointsSpent ? `Списываем: ${price.pointsSpent} бонусов. ` : ""}Начислим: ${price.pointsEarned} бонусов.`
            : ""}
        </p>
        <p className="cart-total" id="cart-total" aria-live="polite">
          Итого: {formatPrice(price.total)}
        </p>
        <button
          className="button button--primary"
          id="cart-checkout"
          type="button"
          disabled={price.subtotal === 0}
          onClick={() => {
            checkout(useBonuses);
            ref.current.querySelector("[data-close]").focus();
          }}
        >
          Оформить заказ
        </button>
      </div>
      <p id="cart-feedback" role="status">
        {cartFeedback}
      </p>
    </dialog>
  );
}
