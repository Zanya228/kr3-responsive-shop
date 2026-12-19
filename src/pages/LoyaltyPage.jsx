import { useShop } from "../components/ShopProvider.jsx";

export default function LoyaltyPage() {
  const { loyalty, joinLoyalty } = useShop();
  return (
    <main className={"page"}>
      <nav className={"breadcrumbs"} aria-label={"Хлебные крошки"}>
        <ol className={"breadcrumbs__list"}>
          <li className={"breadcrumbs__item"}>
            <a className={"breadcrumbs__link"} href={"index.html"}>
              {"Главная"}
            </a>
          </li>
          <li className={"breadcrumbs__item"}>
            <span className={"breadcrumbs__current"} aria-current={"page"}>
              {"Программа лояльности"}
            </span>
          </li>
        </ol>
      </nav>
      <section className={"loyalty-hero section"}>
        <div>
          <p className={"hero__eyebrow"}>{"КЛУБ ТЕХНИКА.ЕСТЬ"}</p>
          <h1>
            {"Хороший выбор."}
            <br />
            {"Приятные бонусы."}
          </h1>
          <p className={"loyalty-hero__text"}>
            {
              "Присоединяйтесь к программе, получайте бонусы за заказы и используйте их для следующих покупок."
            }
          </p>
          <button
            className={"button button--primary"}
            id={"join-loyalty"}
            type={"button"}
            onClick={joinLoyalty}
            disabled={loyalty.joined}
          >
            {loyalty.joined ? "Вы в клубе" : "Стать участником"}
          </button>
          <p className={"loyalty-status"} id={"loyalty-status"} role={"status"}>
            {loyalty.joined
              ? "Программа подключена. Бонусы начислятся за ваш следующий заказ."
              : "Участие бесплатное. Подключение — в одно нажатие."}
          </p>
        </div>
        <div className={"loyalty-card"}>
          <svg
            width={"28"}
            height={"28"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.6"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            aria-hidden={"true"}
          >
            <path d={"M3 9h18v4H3zM5 13v8h14v-8M12 9v12"}></path>
            <path
              d={"M12 9H8a3 3 0 1 1 3-3l1 3Zm0 0h4a3 3 0 1 0-3-3l-1 3Z"}
            ></path>
          </svg>
          <span className={"loyalty-card__label"}>{"ВАША БОНУСНАЯ КАРТА"}</span>
          <strong>
            {"Техника"}
            <span>{".есть"}</span>
          </strong>
          <div>
            <span>{"Бонусный баланс"}</span>
            <b id={"loyalty-balance"}>
              {new Intl.NumberFormat("ru-RU").format(loyalty.points)}
            </b>
          </div>
          <span className={"loyalty-card__foot"}>{"1 бонус = 1 ₽"}</span>
        </div>
      </section>
      <section
        className={"loyalty-benefits section"}
        aria-label={"Условия программы"}
      >
        <article>
          <strong>{"3%"}</strong>
          <h2>{"Возвращаются бонусами"}</h2>
          <p>
            {"От суммы каждого нового заказа после подключения к программе."}
          </p>
        </article>
        <article>
          <strong>{"1 = 1"}</strong>
          <h2>{"Бонус равен рублю"}</h2>
          <p>{"Баланс виден здесь и в личном кабинете."}</p>
        </article>
        <article>
          <strong>{"До 20%"}</strong>
          <h2>{"Можно оплатить бонусами"}</h2>
          <p>{"Выберите списание в корзине при следующем заказе."}</p>
        </article>
      </section>
      <section className={"section loyalty-how"}>
        <div className={"section-heading"}>
          <h2 className={"section__title"}>{"Участвовать просто"}</h2>
        </div>
        <div className={"loyalty-how__grid"}>
          <article>
            <h3>{"Подключитесь к клубу"}</h3>
            <p>
              {
                "Нажмите «Стать участником». Для удобства заполните контакты в личном кабинете."
              }
            </p>
            <a href={"account.html"}>{"Перейти в кабинет"}</a>
          </article>
          <article>
            <h3>{"Соберите заказ"}</h3>
            <p>
              {
                "Добавьте товары в корзину. После оформления 3% от итоговой суммы пополнят бонусный баланс."
              }
            </p>
            <a href={"catalog.html"}>{"Выбрать товары"}</a>
          </article>
          <article>
            <h3>{"Используйте накопленное"}</h3>
            <p>
              {
                "В следующем заказе отметьте «Использовать бонусы». Сумма к списанию и новый итог появятся в корзине."
              }
            </p>
            <a href={"favorites.html"}>{"Посмотреть избранное"}</a>
          </article>
        </div>
      </section>
      <section className={"section faq"}>
        <h2 className={"section__title"}>{"О бонусах без сложностей"}</h2>
        <details className={"faq__item"} id={"faq-answer-1"}>
          <summary className={"faq__question"}>
            {"Как рассчитываются бонусы?"}
          </summary>
          <p className={"faq__answer"}>
            {
              "Начисляется 3% от суммы заказа после списания бонусов. Результат округляется вниз до целого бонуса. Например, заказ на 10 000 ₽ принесёт 300 бонусов."
            }
          </p>
        </details>
        <details className={"faq__item"} id={"faq-answer-2"}>
          <summary className={"faq__question"}>
            {"Когда можно использовать бонусы?"}
          </summary>
          <p className={"faq__answer"}>
            {
              "Сразу в следующем заказе. За один раз можно списать не больше имеющегося баланса и не больше 20% стоимости товаров. Новые бонусы начисляются после оформления заказа."
            }
          </p>
        </details>
        <details className={"faq__item"} id={"faq-answer-3"}>
          <summary className={"faq__question"}>
            {"Сохранятся ли бонусы на другом устройстве?"}
          </summary>
          <p className={"faq__answer"}>
            {
              "Участие и баланс сохраняются в этом браузере, как профиль и история заказов. Они не синхронизируются между устройствами. Очистка данных сайта удалит и бонусный баланс."
            }
          </p>
        </details>
        <details className={"faq__item"} id={"faq-answer-4"}>
          <summary className={"faq__question"}>
            {"Начислятся ли бонусы за прежние заказы?"}
          </summary>
          <p className={"faq__answer"}>
            {
              "Бонусы начисляются только за заказы, оформленные после подключения к программе. Ранее сохранённые заказы баланс не изменяют."
            }
          </p>
        </details>
      </section>
    </main>
  );
}
