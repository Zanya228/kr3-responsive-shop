import { useEffect, useRef, useState } from "react";
import { OrderForm } from "../components/OrderForm.jsx";

export default function OrderPage() {
  const [success, setSuccess] = useState(false);
  const successRef = useRef(null);
  useEffect(() => {
    if (success) successRef.current.focus();
  }, [success]);
  return (
    <main className={"page"}>
      <section className={"section order-page"}>
        <h1>{"Оформление заявки"}</h1>
        <p>
          {
            "Заполните контактные данные. Обязательные поля: имя, e-mail, телефон, тема и согласие."
          }
        </p>
        <p>{"Данные проверяются в браузере и не отправляются на сервер."}</p>
        <OrderForm onSuccess={() => setSuccess(true)} />
        <p
          className={"success-message"}
          id={"success-message"}
          role={"status"}
          tabIndex={"-1"}
          hidden={!success}
          ref={successRef}
        >
          {"Заявка проверена. Данные на сервер не отправляются."}
        </p>
      </section>
    </main>
  );
}
