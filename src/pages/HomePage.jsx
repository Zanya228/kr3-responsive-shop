import { ProductCard } from "../components/ProductCard.jsx";
import { useHomeAnimation } from "../hooks/animations.js";

export default function HomePage() {
  useHomeAnimation();
  return (
    <main className={"page"}>
      <section className={"hero"}>
        <div className={"hero__content"}>
          <p className={"hero__eyebrow"}>{"ТЕХНИКА И ЭЛЕКТРОНИКА"}</p>
          <h1 className={"hero__title"}>
            {"Техника для"}
            <br />
            {"вашего ритма"}
          </h1>
          <p className={"hero__text"}>
            {"Для больших планов, любимой музыки"}
            <br className={"desktop-break"} />
            {" и маленьких повседневных радостей."}
          </p>
          <a className={"button button--primary"} href={"catalog.html"}>
            {"Перейти в каталог"}
          </a>
        </div>
        <div className={"hero__visual"}>
          <span className={"hero__orbit"} aria-hidden={"true"}></span>
          <picture className={"hero__picture"}>
            <source
              media={"(min-width: 768px)"}
              srcSet={"images/product-2-cutout-600.webp"}
            />
            <img
              className={"hero__image"}
              src={"images/product-2-cutout-320.webp"}
              alt={"Ноутбук Redmi Book 14"}
              width={"600"}
              height={"400"}
              fetchPriority={"high"}
            />
          </picture>
          <a className={"hero__product"} href={"product.html?id=laptop"}>
            <span>{"Для работы и вдохновения"}</span>
            <strong>{"Redmi Book 14"}</strong>
            <span>{"75 999 ₽"}</span>
          </a>
          <span className={"hero__label"}>{"Найдётся всё, что нужно."}</span>
        </div>
      </section>
      <section
        className={"benefits section"}
        aria-label={"Преимущества магазина"}
      >
        <div className={"benefits__item"}>
          <span className={"benefits__icon"}>
            <svg
              width={"24"}
              height={"24"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.7"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
            >
              <path d={"M3 7h11v10H3zM14 10h4l3 4v3h-7"}></path>
              <circle cx={"7"} cy={"18"} r={"2"}></circle>
              <circle cx={"17"} cy={"18"} r={"2"}></circle>
            </svg>
          </span>
          <div>
            <h2>{"Доставка"}</h2>
            <p>{"По Москве и в регионы"}</p>
          </div>
        </div>
        <div className={"benefits__item"}>
          <span className={"benefits__icon"}>
            <svg
              width={"24"}
              height={"24"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.7"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
            >
              <path d={"M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"}></path>
              <path d={"m8 12 3 3 5-6"}></path>
            </svg>
          </span>
          <div>
            <h2>{"Гарантия"}</h2>
            <p>{"От 12 месяцев на технику"}</p>
          </div>
        </div>
        <div className={"benefits__item"}>
          <span className={"benefits__icon"}>
            <svg
              width={"24"}
              height={"24"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.7"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
            >
              <path
                d={
                  "M4 13v-2a8 8 0 0 1 16 0v2M4 12H3v7h4v-7H4ZM20 12h1v7h-4v-7h3ZM17 19c0 2-2 2-5 2"
                }
              ></path>
            </svg>
          </span>
          <div>
            <h2>{"Поддержка"}</h2>
            <p>{"Поможем с выбором"}</p>
          </div>
        </div>
      </section>
      <section className={"section home-story"} id={"home-about"}>
        <div>
          <p className={"about-eyebrow"}>{"ТЕХНИКА.ЕСТЬ — ДЛЯ ВАШИХ ЗАДАЧ"}</p>
          <h2>
            {"Полезная техника."}
            <br />
            {"Понятный выбор."}
          </h2>
        </div>
        <div>
          <p>
            {
              "Собрали в одном каталоге электронику для работы и отдыха, а также технику для дома: ноутбуки, консоли, наушники, телевизоры, стиральные машины и устройства для уборки."
            }
          </p>
          <p>
            {
              "В карточках — коротко о главном, на странице товара — подробные характеристики. Выбирайте по задачам, бюджету и удобству, сохраняйте понравившееся и возвращайтесь к нему в своём темпе."
            }
          </p>
          <a href={"about.html"}>{"Больше о магазине"}</a>
        </div>
      </section>
      <section className={"section"} id={"popular"}>
        <div className={"section-heading"}>
          <h2 className={"section__title"}>{"Популярные товары"}</h2>
          <a className={"button button--secondary"} href={"catalog.html"}>
            {"Весь каталог"}
          </a>
        </div>
        <div className={"products-grid"}>
          <ProductCard id={"ps5"} />
          <ProductCard id={"airpods"} />
          <ProductCard id={"laptop"} />
          <ProductCard id={"tv"} />
        </div>
      </section>
      <section className={"section categories"} id={"categories"}>
        <div className={"section-heading"}>
          <h2 className={"section__title"}>{"Что ищете сегодня?"}</h2>
          <span className={"section-caption"}>{"Техника под ваши задачи"}</span>
        </div>
        <div className={"categories__grid"}>
          <a className={"category-tile"} href={"catalog.html?category=ps5"}>
            <span>{"Консоли"}</span>
            <img
              src={"images/product-1-cutout-320.webp"}
              alt={""}
              width={"600"}
              height={"580"}
              loading={"lazy"}
            />
          </a>
          <a className={"category-tile"} href={"catalog.html?category=laptop"}>
            <span>{"Ноутбуки"}</span>
            <img
              src={"images/product-2-cutout-320.webp"}
              alt={""}
              width={"600"}
              height={"400"}
              loading={"lazy"}
            />
          </a>
          <a className={"category-tile"} href={"catalog.html?category=airpods"}>
            <span>{"Наушники"}</span>
            <img
              src={"images/product-3-cutout-320.webp"}
              alt={""}
              width={"600"}
              height={"600"}
              loading={"lazy"}
            />
          </a>
          <a className={"category-tile"} href={"catalog.html?category=vacuum"}>
            <span>{"Для дома"}</span>
            <img
              src={"images/robot-cutout-320.webp"}
              alt={""}
              width={"600"}
              height={"492"}
              loading={"lazy"}
            />
          </a>
        </div>
      </section>
      <section className={"section home-guide"} id={"selection-guide"}>
        <div className={"section-heading"}>
          <h2 className={"section__title"}>
            {"Сначала задача — потом техника"}
          </h2>
          <span className={"section-caption"}>
            {"Несколько ориентиров для выбора"}
          </span>
        </div>
        <div className={"home-guide__grid"}>
          <article>
            <h3>{"Для работы и учёбы"}</h3>
            <p>
              {
                "Смотрите на процессор, объём памяти и вес ноутбука. Если часто работаете вне дома, важны также автономность и удобный размер экрана."
              }
            </p>
            <a href={"catalog.html?category=laptop"}>{"Подобрать ноутбук"}</a>
          </article>
          <article>
            <h3>{"Для игр и любимой музыки"}</h3>
            <p>
              {
                "Для консоли проверьте объём накопителя и подключение к телевизору. Для наушников — посадку, шумоподавление и время работы."
              }
            </p>
            <a href={"catalog.html?category=airpods"}>{"Выбрать наушники"}</a>
          </article>
          <article>
            <h3>{"Для повседневных дел"}</h3>
            <p>
              {
                "Бытовую технику выбирайте под пространство и привычки: сравните габариты, вместимость, режимы работы и удобство ухода."
              }
            </p>
            <a href={"catalog.html?category=vacuum"}>
              {"Найти технику для дома"}
            </a>
          </article>
        </div>
      </section>
      <section
        className={"section home-club"}
        aria-labelledby={"home-club-title"}
      >
        <strong className={"home-club__number"}>{"3%"}</strong>
        <div>
          <h2 id={"home-club-title"}>{"Больше пользы с каждой покупкой"}</h2>
          <p>
            {
              "Получайте бонусы за новые заказы. 1 бонус = 1 ₽, а оплатить ими можно до 20% следующего заказа."
            }
          </p>
        </div>
        <a className={"button button--primary"} href={"loyalty.html"}>
          {"Вступить в клуб"}
        </a>
      </section>
      <section className={"section home-shopping"} id={"how-to-order"}>
        <div className={"section-heading"}>
          <h2 className={"section__title"}>
            {"От первого интереса до своего выбора"}
          </h2>
          <a className={"button button--secondary"} href={"order.html"}>
            {"Нужна консультация?"}
          </a>
        </div>
        <div className={"home-shopping__grid"}>
          <article>
            <h3>{"Найдите подходящее"}</h3>
            <p>
              {
                "Начните с поиска по сайту или категории. В каталоге задайте бюджет и примените фильтры."
              }
            </p>
          </article>
          <article>
            <h3>{"Посмотрите детали"}</h3>
            <p>
              {
                "Откройте карточку товара: изучите фотографии, характеристики и описание перед выбором."
              }
            </p>
          </article>
          <article>
            <h3>{"Сохраните понравившееся"}</h3>
            <p>
              {
                "Сердечко добавит товар в избранное, а кнопка корзины поможет собрать несколько покупок вместе."
              }
            </p>
          </article>
          <article>
            <h3>{"Вернитесь к заказам"}</h3>
            <p>
              {
                "Состав и итоговая сумма оформленного заказа появятся в личном кабинете. Участники клуба также увидят движение бонусов."
              }
            </p>
          </article>
        </div>
      </section>
      <aside className={"info-box"}>
        <h2 className={"info-box__title"}>{"Нас выбирают"}</h2>
        <article className={"review-card"}>
          <p className={"review-card__user"}>{" Елена Г. "}</p>
          <p className={"review-card__text"}>
            {
              " - Заказывала здесь ноутбук, пришел точно по дате, материал приятный, монитор работает хорошо. Довольна покупкой, спасибо! "
            }
          </p>
          <p className={"review-card__text"}>{" ⭐⭐⭐⭐⭐ "}</p>
        </article>
        <article className={"review-card"}>
          <p className={"review-card__user"}>{" Владимир Т. "}</p>
          <p className={"review-card__text"}>
            {
              " - Очень понравились беспроводные наушники — качество отличное, выглядят красиво. Рекомендую этот магазин, всё на высоте. "
            }
          </p>
          <p className={"review-card__text"}>{" ⭐⭐⭐⭐⭐ "}</p>
        </article>
        <article className={"review-card"}>
          <p className={"review-card__user"}>{" Екатерина В. "}</p>
          <p className={"review-card__text"}>
            {
              " - Заказывала здесь ноутбук, пришел точно по дате, материал приятный, монитор работает хорошо. Довольна покупкой, спасибо! "
            }
          </p>
          <p className={"review-card__text"}>{" ⭐⭐⭐⭐⭐ "}</p>
        </article>
      </aside>
      <section className={"section faq"} id={"faq"}>
        <h2 className={"section__title"}>{"Частые вопросы"}</h2>
        <details className={"faq__item"} id={"faq-answer-1"}>
          <summary className={"faq__question"}>
            {"Сколько времени занимает доставка?"}
          </summary>
          <p className={"faq__answer"}>
            {
              " По Москве и Санкт-Петербургу доставляем за 1–2 дня, в другие города России — за 3–7 дней. Точную дату менеджер назовёт при подтверждении заказа. "
            }
          </p>
        </details>
        <details className={"faq__item"} id={"faq-answer-2"}>
          <summary className={"faq__question"}>
            {"Есть ли гарантия на технику?"}
          </summary>
          <p className={"faq__answer"}>
            {
              " Да, вся техника официальная и продаётся с гарантией производителя от 1 года. Гарантийный талон и чек мы кладём в каждую посылку. "
            }
          </p>
        </details>
        <details className={"faq__item"} id={"faq-answer-3"}>
          <summary className={"faq__question"}>
            {"Можно ли вернуть товар, если он не подошёл?"}
          </summary>
          <p className={"faq__answer"}>
            {
              " Да, в течение 14 дней после покупки, если товар не был в использовании и сохранена упаковка. Напишите нам через форму обратной связи — мы оформим возврат. "
            }
          </p>
        </details>
      </section>
    </main>
  );
}
