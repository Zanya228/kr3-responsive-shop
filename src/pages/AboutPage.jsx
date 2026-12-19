export default function AboutPage() {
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
              {"О нас"}
            </span>
          </li>
        </ol>
      </nav>
      <section className={"about-hero section"}>
        <div className={"about-hero__content"}>
          <p className={"about-eyebrow"}>{"О МАГАЗИНЕ ТЕХНИКА.ЕСТЬ"}</p>
          <h1>
            {"Техника, с которой"}
            <br />
            {"жить удобнее."}
          </h1>
          <p>
            {
              "Работать над большим проектом, слушать любимую музыку, проводить вечер за игрой или освободить время от домашних дел — для каждого ритма найдётся своя техника."
            }
          </p>
          <a className={"button button--primary"} href={"catalog.html"}>
            {"Найти свою технику"}
          </a>
        </div>
        <div className={"about-hero__visual"} aria-hidden={"true"}>
          <div className={"about-hero__photo about-hero__photo--laptop"}>
            <img
              src={"images/product-2-cutout-600.webp"}
              alt={""}
              width={"600"}
              height={"400"}
            />
          </div>
          <div className={"about-hero__photo about-hero__photo--audio"}>
            <img
              src={"images/product-3-cutout-320.webp"}
              alt={""}
              width={"600"}
              height={"600"}
            />
          </div>
          <span className={"about-hero__note"}>
            {"Для работы. Для дома. Для себя."}
          </span>
        </div>
      </section>
      <section className={"about-intro section"}>
        <h2>
          {"Выбирать проще,"}
          <br />
          {"когда всё понятно."}
        </h2>
        <div>
          <p>
            {
              "«Техника.есть» — интернет-магазин электроники и бытовой техники. Мы объединяем в одном каталоге устройства для повседневных задач: от ноутбука и наушников до холодильника и робота-пылесоса."
            }
          </p>
          <p>
            {
              "Наш подход — говорить о технике понятным языком. Краткое описание помогает сориентироваться, а фотографии и характеристики на странице товара — разобраться в деталях и выбрать то, что подходит именно вам."
            }
          </p>
        </div>
      </section>
      <section className={"section"}>
        <div className={"section-heading"}>
          <h2 className={"section__title"}>{"Для разных сторон жизни"}</h2>
          <span className={"section-caption"}>
            {"Всё важное в одном месте"}
          </span>
        </div>
        <div className={"about-directions"}>
          <a
            className={"about-direction"}
            href={"catalog.html?category=laptop"}
          >
            <img
              src={"images/product-2-cutout-320.webp"}
              alt={"Ноутбук Redmi Book"}
              width={"600"}
              height={"400"}
              loading={"lazy"}
            />
            <h3>{"Работать и создавать"}</h3>
            <p>{"Ноутбуки для идей, новых навыков и ежедневных задач."}</p>
            <span>{"Выбрать ноутбук"}</span>
          </a>
          <a className={"about-direction"} href={"catalog.html?category=ps5"}>
            <img
              src={"images/product-1-cutout-320.webp"}
              alt={"Игровая консоль Sony PlayStation 5"}
              width={"600"}
              height={"580"}
              loading={"lazy"}
            />
            <h3>{"Отдыхать с удовольствием"}</h3>
            <p>
              {"Консоли и наушники для любимых игр, музыки и вечеров дома."}
            </p>
            <span>{"Посмотреть консоли"}</span>
          </a>
          <a
            className={"about-direction"}
            href={"catalog.html?category=vacuum"}
          >
            <img
              src={"images/robot-cutout-320.webp"}
              alt={"Робот-пылесос Dreame"}
              width={"600"}
              height={"492"}
              loading={"lazy"}
            />
            <h3>{"Заботиться о доме"}</h3>
            <p>
              {"Бытовая техника, которая берёт часть повседневных дел на себя."}
            </p>
            <span>{"Выбрать технику для уборки"}</span>
          </a>
        </div>
      </section>
      <section className={"about-values section"}>
        <div className={"section-heading"}>
          <h2 className={"section__title"}>{"Что для нас важно"}</h2>
        </div>
        <div className={"about-values__grid"}>
          <article>
            <span className={"about-value-icon"} aria-hidden={"true"}>
              {"✓"}
            </span>
            <h3>{"Понятная информация"}</h3>
            <p>
              {
                "Цена, основные функции и характеристики — рядом с товаром. Важные детали легко найти и сопоставить со своими задачами."
              }
            </p>
          </article>
          <article>
            <span className={"about-value-icon"} aria-hidden={"true"}>
              {"♡"}
            </span>
            <h3>{"Выбор в вашем темпе"}</h3>
            <p>
              {
                "Сохраняйте понравившиеся товары в избранное, возвращайтесь к ним и собирайте корзину, когда будете готовы."
              }
            </p>
          </article>
          <article>
            <svg
              className={"about-value-icon"}
              width={"36"}
              height={"36"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.5"}
              aria-hidden={"true"}
            >
              <path
                d={
                  "M4 13v-2a8 8 0 0 1 16 0v2M3 12h4v7H3zM17 12h4v7h-4zM17 19c0 2-2 2-5 2"
                }
              ></path>
            </svg>
            <h3>{"Внимание к вопросам"}</h3>
            <p>
              {
                "Не уверены, какая модель подойдёт? Опишите свои задачи в заявке — так проще обсудить выбор и уточнить детали."
              }
            </p>
          </article>
        </div>
      </section>
      <section className={"about-cta section"}>
        <div>
          <p className={"about-eyebrow"}>{"НАЧНЁМ С ВАШИХ ЗАДАЧ"}</p>
          <h2>{"Нужна помощь с выбором?"}</h2>
          <p>{"Расскажите, какую технику ищете и что для вас важно."}</p>
        </div>
        <div className={"about-cta__actions"}>
          <a className={"button button--primary"} href={"order.html"}>
            {"Оставить заявку"}
          </a>
          <a className={"button button--secondary"} href={"contacts.html"}>
            {"Контакты магазина"}
          </a>
        </div>
      </section>
    </main>
  );
}
