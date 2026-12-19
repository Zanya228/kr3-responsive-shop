import { useAccount } from "../hooks/useAccount.js";
import { OrderHistory } from "../components/OrderHistory.jsx";

export default function AccountPage() {
  const a = useAccount();
  return (
    <main className={"page account-page__main"}>
      <nav className={"breadcrumbs"} aria-label={"Хлебные крошки"}>
        <ol className={"breadcrumbs__list"}>
          <li className={"breadcrumbs__item"}>
            <a className={"breadcrumbs__link"} href={"index.html"}>
              {"Главная"}
            </a>
          </li>
          <li className={"breadcrumbs__item"}>
            <span className={"breadcrumbs__current"} aria-current={"page"}>
              {"Личный кабинет"}
            </span>
          </li>
        </ol>
      </nav>
      <div className={"personal-page-heading"}>
        <h1>{"Личный кабинет"}</h1>
        <p>
          {
            "Сохраните контактные данные — они будут подставляться в форму заявки на этом устройстве."
          }
        </p>
      </div>
      <div className={"account-layout section"}>
        <section
          className={"account-panel"}
          aria-labelledby={"profile-heading"}
        >
          <h2 id={"profile-heading"}>{"Мои данные"}</h2>
          <form
            className={"profile-form"}
            id={"profile-form"}
            onSubmit={a.submit}
          >
            <label htmlFor={"profile-name"}>{"Имя"}</label>
            <input
              className={"order-form__input"}
              id={"profile-name"}
              name={"name"}
              minLength={"2"}
              maxLength={"80"}
              autoComplete={"given-name"}
              required
              value={a.draft.name}
              onChange={(e) => a.change("name", e.target.value)}
            />
            <label htmlFor={"profile-email"}>{"Электронная почта"}</label>
            <input
              className={"order-form__input"}
              id={"profile-email"}
              name={"email"}
              type={"email"}
              maxLength={"120"}
              autoComplete={"email"}
              required
              value={a.draft.email}
              onChange={(e) => a.change("email", e.target.value)}
            />
            <label htmlFor={"profile-phone"}>{"Телефон"}</label>
            <input
              className={"order-form__input"}
              id={"profile-phone"}
              name={"phone"}
              type={"tel"}
              inputMode={"tel"}
              autoComplete={"tel"}
              placeholder={"+7 (900) 000-00-00"}
              pattern={"^\\+7 \\(\\d{3}\\) \\d{3}-\\d{2}-\\d{2}$"}
              aria-describedby={"profile-phone-hint"}
              value={a.draft.phone}
              onChange={(e) => a.change("phone", e.target.value)}
            />
            <small className={"order-form__hint"} id={"profile-phone-hint"}>
              {"Необязательно. Формат: +7 (900) 000-00-00"}
            </small>
            <button className={"button button--primary"} type={"submit"}>
              {"Сохранить данные"}
            </button>
          </form>
          <p id={"profile-status"} role={"status"}>
            {a.status}
          </p>
          <button
            className={"button button--secondary"}
            id={"profile-logout"}
            type={"button"}
            hidden={!a.profile}
            onClick={a.logout}
          >
            {"Выйти из профиля"}
          </button>
        </section>
        <aside className={"account-feature"}>
          <svg
            width={"36"}
            height={"36"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.6"}
            strokeLinecap={"round"}
            aria-hidden={"true"}
          >
            <circle cx={"12"} cy={"7"} r={"4"}></circle>
            <path d={"M4 21v-2a8 8 0 0 1 16 0v2"}></path>
          </svg>
          <h2 id={"profile-greeting"}>
            {a.profile ? `Здравствуйте, ${a.profile.name}!` : "Ваш профиль"}
          </h2>
          <p>
            {
              "Данные профиля и история заказов хранятся в этом браузере и не синхронизируются между устройствами."
            }
          </p>
          <a className={"button button--primary"} href={"catalog.html"}>
            {"Перейти в каталог"}
          </a>
          <a className={"account-feature__link"} href={"favorites.html"}>
            {"Посмотреть избранное"}
          </a>
        </aside>
      </div>
      <section
        className={"account-orders section"}
        aria-labelledby={"history-title"}
      >
        <div className={"section-heading"}>
          <h2 id={"history-title"} className={"section__title"}>
            {"История заказов"}
          </h2>
          <a
            className={"button button--secondary"}
            id={"account-loyalty"}
            href={"loyalty.html"}
          >
            {a.loyalty.joined
              ? `Ваш баланс: ${a.loyalty.points} бонусов`
              : "Программа лояльности"}
          </a>
        </div>
        <OrderHistory />
      </section>
    </main>
  );
}
