import { useEffect, useRef } from "react";
import { useShop } from "./ShopProvider.jsx";
import { OrderForm } from "./OrderForm.jsx";

export function OrderDialog() {
  const { orderProduct, setOrderProduct, setEnquirySuccess } = useShop();
  const ref = useRef(null);
  useEffect(() => {
    if (orderProduct === null) return;
    const trigger = document.activeElement;
    ref.current.showModal();
    return () => trigger?.focus();
  }, [orderProduct]);
  return orderProduct === null ? null : (
    <dialog
      className="order-dialog"
      id="order-dialog"
      aria-labelledby="order-dialog-title"
      ref={ref}
      onClose={() => setOrderProduct(null)}
      onCancel={() => setOrderProduct(null)}
    >
      <h2 className="order-dialog__title" id="order-dialog-title">
        Оформление заявки
      </h2>
      <OrderForm
        selected={orderProduct}
        modal
        onClose={() => setOrderProduct(null)}
        onSuccess={() => setEnquirySuccess(true)}
      />
    </dialog>
  );
}
