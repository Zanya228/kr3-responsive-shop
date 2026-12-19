export default function ContactsPage() {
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
              {"Контакты"}
            </span>
          </li>
        </ol>
      </nav>
      <div className={"personal-page-heading"}>
        <h1>{"Давайте на связи"}</h1>
        <p>
          {
            "Поможем разобраться в технике, уточнить детали заказа и найти подходящее решение."
          }
        </p>
      </div>
      <section
        className={"contact-channels section"}
        aria-label={"Способы связи"}
      >
        <article className={"contact-channel"}>
          <span className={"contact-channel__icon"}>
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
              <path
                d={
                  "m7 3 3 5-2 2c1 3 3 5 6 6l2-2 5 3c-1 4-3 5-6 4C8 19 5 16 3 9 2 6 3 4 7 3Z"
                }
              ></path>
            </svg>
          </span>
          <h2>{"Позвонить"}</h2>
          <p>{"Обсудить выбор модели и задать вопросы о заказе."}</p>
          <div className={"contact-phone"}>
            <span>{"Приём звонков: 9:00–19:00"}</span>
            <a className={"contact-channel__link"} href={"tel:+79000000000"}>
              {"+7 (900) 000-00-00"}
            </a>
          </div>
        </article>
        <article className={"contact-channel"}>
          <span className={"contact-channel__icon"}>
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
              <rect x={"3"} y={"5"} width={"18"} height={"14"} rx={"2"}></rect>
              <path d={"m3 6 9 7 9-7"}></path>
            </svg>
          </span>
          <h2>{"Написать письмо"}</h2>
          <p>{"Отправить подробный вопрос или информацию по обращению."}</p>
          <a
            className={"contact-channel__link"}
            href={"mailto:info@example.com"}
          >
            {"info@example.com"}
          </a>
        </article>
        <article className={"contact-channel"}>
          <span className={"contact-channel__icon"}>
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
              <path
                d={
                  "M21 11a8 8 0 0 1-8 8H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"
                }
              ></path>
              <path d={"M7 8h10M7 12h7"}></path>
            </svg>
          </span>
          <h2>{"Оставить заявку"}</h2>
          <p>{"Рассказать о своих задачах и указать удобные контакты."}</p>
          <a className={"contact-channel__link"} href={"order.html"}>
            {"Заполнить форму"}
          </a>
        </article>
      </section>
      <section className={"contact-details section"}>
        <div className={"contact-details__intro"}>
          <p className={"about-eyebrow"}>{"ТЕХНИКА.ЕСТЬ · МОСКВА"}</p>
          <h2>{"Ближе, чем кажется."}</h2>
          <p>
            {
              "Наш магазин работает онлайн: каталог, избранное и корзина доступны в любое время. Найдите подходящую технику, а вопросы о комплектации, доставке и получении укажите в обращении."
            }
          </p>
          <a className={"button button--primary"} href={"catalog.html"}>
            {"Посмотреть каталог"}
          </a>
        </div>
        <div className={"contact-details__info"}>
          <h3>{"Перед обращением"}</h3>
          <dl>
            <div>
              <dt>{"Адрес магазина"}</dt>
              <dd>{"г. Москва, Цветной бульвар, д. 2"}</dd>
            </div>
            <div>
              <dt>{"Доставка"}</dt>
              <dd>
                {
                  "Возможность доставки в ваш город уточняйте при обсуждении заказа."
                }
              </dd>
            </div>
            <div>
              <dt>{"Приём звонков"}</dt>
              <dd>{"С 9:00 до 19:00."}</dd>
            </div>
            <div>
              <dt>{"Онлайн-заявки"}</dt>
              <dd>
                {
                  "Форму можно заполнить круглосуточно. Удобное время для связи укажите в комментарии."
                }
              </dd>
            </div>
            <div>
              <dt>{"Информация о заказе"}</dt>
              <dd>
                {"Номер и состав сохранённого заказа доступны в "}
                <a href={"account.html#history-title"}>{"личном кабинете"}</a>
                {"."}
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section
        className={"section contact-location"}
        id={"how-to-reach"}
        aria-labelledby={"location-title"}
      >
        <div className={"section-heading"}>
          <h2 className={"section__title"} id={"location-title"}>
            {"Как до нас добраться"}
          </h2>
          <span className={"section-caption"}>
            {"Москва, Цветной бульвар, д. 2"}
          </span>
        </div>
        <div className={"contact-location__grid"}>
          <div className={"contact-location__map"}>
            <iframe
              src={
                "https://yandex.ru/map-widget/v1/?mode=search&text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%A6%D0%B2%D0%B5%D1%82%D0%BD%D0%BE%D0%B9%20%D0%B1%D1%83%D0%BB%D1%8C%D0%B2%D0%B0%D1%80%2C%202&z=17"
              }
              title={"Карта: Москва, Цветной бульвар, дом 2"}
              width={"720"}
              height={"430"}
              loading={"lazy"}
              referrerPolicy={"strict-origin-when-cross-origin"}
              allowFullScreen
            ></iframe>
            <div className={"contact-location__map-caption"}>
              <span>{"г. Москва, Цветной бульвар, д. 2"}</span>
              <a
                href={
                  "https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%A6%D0%B2%D0%B5%D1%82%D0%BD%D0%BE%D0%B9%20%D0%B1%D1%83%D0%BB%D1%8C%D0%B2%D0%B0%D1%80%2C%202&z=17"
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"Открыть большую карту"}
              </a>
            </div>
          </div>
          <div className={"contact-location__directions"}>
            <article>
              <span className={"contact-location__badge"} aria-hidden={"true"}>
                {"М"}
              </span>
              <div>
                <h3>{"От метро «Трубная»"}</h3>
                <p>
                  {
                    "Выходите в сторону Цветного бульвара. Дом 2 находится у пересечения Цветного и Рождественского бульваров."
                  }
                </p>
              </div>
            </article>
            <article>
              <svg
                width={"26"}
                height={"26"}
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
                    "m5 7 2-4h10l2 4 2 3v8H3v-8l2-3ZM5 7h14M3 12h18M6 18v3M18 18v3"
                  }
                ></path>
                <circle cx={"7"} cy={"15"} r={"1"}></circle>
                <circle cx={"17"} cy={"15"} r={"1"}></circle>
              </svg>
              <div>
                <h3>{"На автомобиле или такси"}</h3>
                <p>
                  {
                    "Укажите в навигаторе: «Москва, Цветной бульвар, 2». Актуальный маршрут и ситуацию на дорогах можно посмотреть на карте."
                  }
                </p>
              </div>
            </article>
            <article>
              <svg
                width={"26"}
                height={"26"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.7"}
                strokeLinecap={"round"}
                aria-hidden={"true"}
              >
                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                <path d={"M12 7v5l3 2"}></path>
              </svg>
              <div>
                <h3>{"Перед визитом"}</h3>
                <p>
                  {
                    "Уточните детали посещения и вход по телефону. Приём звонков: 9:00–19:00."
                  }
                  <br />
                  <a href={"tel:+79000000000"}>{"+7 (900) 000-00-00"}</a>
                </p>
              </div>
            </article>
            <a
              className={"button button--primary"}
              href={
                "https://yandex.ru/maps/?mode=routes&rtext=~%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%A6%D0%B2%D0%B5%D1%82%D0%BD%D0%BE%D0%B9%20%D0%B1%D1%83%D0%BB%D1%8C%D0%B2%D0%B0%D1%80%2C%202&rtt=mt"
              }
              target={"_blank"}
              rel={"noopener noreferrer"}
            >
              {"Построить маршрут"}
            </a>
          </div>
        </div>
      </section>
      <section className={"section faq"}>
        <h2 className={"section__title"}>{"С чем можем помочь"}</h2>
        <details className={"faq__item"} id={"faq-answer-1"}>
          <summary className={"faq__question"}>
            {"Не получается выбрать модель"}
          </summary>
          <p className={"faq__answer"}>
            {
              "Расскажите, для каких задач нужна техника, какой бюджет вы рассматриваете и какие функции особенно важны. Если уже нашли несколько вариантов, укажите их названия в заявке."
            }
          </p>
        </details>
        <details className={"faq__item"} id={"faq-answer-2"}>
          <summary className={"faq__question"}>
            {"Есть вопрос по заказу"}
          </summary>
          <p className={"faq__answer"}>
            {
              "Укажите номер заказа, название товара и свой вопрос. Так в обращении будет вся необходимая информация. Посмотреть сохранённые заказы можно в личном кабинете."
            }
          </p>
        </details>
        <details className={"faq__item"} id={"faq-answer-3"}>
          <summary className={"faq__question"}>
            {"Нужна помощь после покупки"}
          </summary>
          <p className={"faq__answer"}>
            {
              "В письме укажите модель устройства, номер заказа и опишите ситуацию. Если вопрос связан с неисправностью, приложите фотографии и расскажите, при каких условиях она проявляется."
            }
          </p>
        </details>
      </section>
      <section className={"support-cta section"} id={"feedback"}>
        <div>
          <h2>{"Начнём с вашего вопроса"}</h2>
          <p>{"Выберите тему обращения и оставьте контактные данные."}</p>
        </div>
        <a className={"button button--primary"} href={"order.html"}>
          {"Оставить заявку"}
        </a>
      </section>
    </main>
  );
}
