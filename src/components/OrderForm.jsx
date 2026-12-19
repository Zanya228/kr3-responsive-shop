import { useRef, useState } from "react";
import { useShop } from "./ShopProvider.jsx";

export function OrderForm({
  selected = "",
  modal = false,
  onClose,
  onSuccess,
}) {
  const { profile } = useShop();
  const formRef = useRef(null);
  const [invalid, setInvalid] = useState([]);
  const submit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    setInvalid(
      Array.from(form.elements)
        .filter((field) => field.willValidate && !field.validity.valid)
        .map((field) => field.name),
    );
    if (!form.reportValidity()) return;
    form.reset();
    onSuccess();
    onClose?.();
  };
  const input = (e) =>
    setInvalid((fields) => fields.filter((name) => name !== e.target.name));
  const reset = () => setInvalid([]);
  return (
    <form
      className={"order-form"}
      id={"order-form"}
      action={"#"}
      method={"post"}
      noValidate
      ref={formRef}
      onSubmit={submit}
      onInput={input}
      onReset={reset}
    >
      {modal ? (
        <input
          id="selected-product"
          name="selected-product"
          type="hidden"
          value={selected}
        />
      ) : (
        <div className={"order-form__field order-form__field--wide"}>
          <label className={"order-form__label"} htmlFor={"selected-product"}>
            {"Товар"}
          </label>
          <select
            className={"order-form__select"}
            id={"selected-product"}
            name={"selected-product"}
            aria-invalid={invalid.includes("selected-product") || undefined}
            defaultValue={selected || ""}
          >
            <option value={""}>{"Нужна консультация"}</option>
            <option>{"Консоль Sony PlayStation 5 Slim 825GB"}</option>
            <option>{"Ноутбук Redmi Book 14 2024 i5-13420H/16GB+1TB"}</option>
            <option>{"Наушники беспроводные Apple AirPods Pro 3"}</option>
            <option>{"Телевизор Hisense MiniLED 55″"}</option>
            <option>{"Электромясорубка Gorenje"}</option>
            <option>{"Стиральная машина Gorenje"}</option>
            <option>{"Пылесос Gorenje с контейнером"}</option>
            <option>{"Двухкамерный холодильник"}</option>
            <option>{"Робот-пылесос Dreame"}</option>
          </select>
        </div>
      )}
      <div className={"order-form__field"}>
        <label className={"order-form__label"} htmlFor={"order-name"}>
          {"Имя"}
        </label>
        <input
          className={"order-form__input"}
          id={"order-name"}
          name={"name"}
          type={"text"}
          placeholder={"Введите ваше имя"}
          minLength={"2"}
          autoComplete={"given-name"}
          required
          defaultValue={profile?.name || ""}
          aria-invalid={invalid.includes("name") || undefined}
        />
      </div>
      <div className={"order-form__field"}>
        <label className={"order-form__label"} htmlFor={"order-email"}>
          {"E-mail"}
        </label>
        <input
          className={"order-form__input"}
          id={"order-email"}
          name={"email"}
          type={"email"}
          placeholder={"example@mail.ru"}
          autoComplete={"email"}
          required
          defaultValue={profile?.email || ""}
          aria-invalid={invalid.includes("email") || undefined}
        />
      </div>
      <div className={"order-form__field"}>
        <label className={"order-form__label"} htmlFor={"order-phone"}>
          {"Телефон"}
        </label>
        <input
          className={"order-form__input"}
          id={"order-phone"}
          aria-describedby={"order-phone-hint"}
          name={"phone"}
          type={"tel"}
          inputMode={"tel"}
          placeholder={"+7 (900) 000-00-00"}
          pattern={"^\\+7 \\(\\d{3}\\) \\d{3}-\\d{2}-\\d{2}$"}
          required
          defaultValue={profile?.phone || ""}
          aria-invalid={invalid.includes("phone") || undefined}
        />
        <small className={"order-form__hint"} id={"order-phone-hint"}>
          {"Формат: +7 (900) 000-00-00"}
        </small>
      </div>
      <div className={"order-form__field"}>
        <label className={"order-form__label"} htmlFor={"order-date"}>
          {"Дата связи"}
        </label>
        <input
          className={"order-form__input"}
          id={"order-date"}
          name={"date"}
          type={"date"}
          aria-invalid={invalid.includes("date") || undefined}
        />
      </div>
      <div className={"order-form__field"}>
        <label className={"order-form__label"} htmlFor={"order-topic"}>
          {"Тема заявки"}
        </label>
        <select
          className={"order-form__select"}
          id={"order-topic"}
          name={"topic"}
          required
          aria-invalid={invalid.includes("topic") || undefined}
        >
          <option value={""}>{"Выберите тему"}</option>
          <option value={"product"}>{"Заказ товара"}</option>
          <option value={"consultation"}>{"Консультация"}</option>
          <option value={"delivery"}>{"Доставка"}</option>
        </select>
      </div>
      <div className={"order-form__field order-form__field--wide"}>
        <label className={"order-form__label"} htmlFor={"order-comment"}>
          {"Комментарий"}
        </label>
        <textarea
          className={"order-form__textarea"}
          id={"order-comment"}
          name={"comment"}
          rows={"4"}
          placeholder={"Укажите дополнительную информацию"}
          aria-invalid={invalid.includes("comment") || undefined}
        ></textarea>
      </div>
      <div
        className={
          "order-form__field order-form__field--checkbox order-form__field--wide"
        }
      >
        <label className={"order-form__checkbox-label"}>
          <input
            className={"order-form__checkbox"}
            id={"order-agreement"}
            name={"agreement"}
            type={"checkbox"}
            required
            aria-invalid={invalid.includes("agreement") || undefined}
          />
          {" Я согласен на обработку данных "}
        </label>
      </div>
      <div className={"order-form__actions"}>
        <>
          {modal ? (
            <button
              className="button button--secondary"
              type="button"
              onClick={onClose}
            >
              Закрыть
            </button>
          ) : (
            <button className="button button--secondary" type="reset">
              Очистить
            </button>
          )}
        </>
        <button className={"button button--primary"} type={"submit"}>
          {"Отправить заявку"}
        </button>
      </div>
    </form>
  );
}
