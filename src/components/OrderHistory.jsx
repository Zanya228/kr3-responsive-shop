import { useShop } from "./ShopProvider.jsx";
import { formatPrice } from "../lib/product.js";

export function OrderHistory() {
  const { orders } = useShop();
  return (
    <div id="order-history">
      {!orders.length && <p>Заказов пока нет.</p>}
      {orders.map((order) => (
        <div className="cart-item" key={order.id}>
          <strong>
            Заказ №{order.id} — {formatPrice(order.total)}
          </strong>
          <p>
            {order.items
              .map((item) => `${item.title} × ${item.quantity}`)
              .join(", ")}
          </p>
          {order.pointsEarned || order.pointsSpent ? (
            <p>
              Бонусы: начислено {order.pointsEarned || 0}, списано{" "}
              {order.pointsSpent || 0}.
            </p>
          ) : null}
          <p>Статус: заказ сохранён в браузере</p>
        </div>
      ))}
    </div>
  );
}
