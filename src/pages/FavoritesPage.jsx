import { ProductCard } from "../components/ProductCard.jsx";
import { useCatalog } from "../hooks/useCatalog.js";

export default function FavoritesPage() {
  const c = useCatalog(true);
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
              {"Избранное"}
            </span>
          </li>
        </ol>
      </nav>
      <div className={"personal-page-heading"}>
        <h1>{"Избранное"}</h1>
        <p>
          {
            "Товары, которые вы сохранили. Всё, что понравилось, — в одном месте."
          }
        </p>
      </div>
      <section className={"catalog-layout"}>
        <aside className={"catalog-filters"}>
          <h2 className={"catalog-filters__title"}>{"Фильтры"}</h2>
          <form
            className={"catalog-filters__form"}
            id={"catalog-filters"}
            action={"#"}
            method={"get"}
            onSubmit={c.apply}
            onReset={c.reset}
          >
            <label htmlFor={"catalog-category"}>{"Категория"}</label>
            <select
              className={"catalog-filters__input"}
              id={"catalog-category"}
              value={c.draft.category}
              onChange={(e) => c.change("category", e.target.value)}
            >
              <option value={""}>{"Все категории"}</option>
              <option value={"ps5"}>{"Игровые консоли"}</option>
              <option value={"laptop"}>{"Ноутбуки"}</option>
              <option value={"airpods"}>{"Наушники"}</option>
              <option value={"tv"}>{"Телевизоры"}</option>
              <option value={"grinder"}>{"Мясорубки"}</option>
              <option value={"washer"}>{"Стиральные машины"}</option>
              <option value={"vacuum"}>{"Пылесосы"}</option>
              <option value={"fridge"}>{"Холодильники"}</option>
            </select>
            <fieldset className={"catalog-filters__group"}>
              <legend className={"catalog-filters__legend"}>{"Цена"}</legend>
              <label
                className={"catalog-filters__label"}
                htmlFor={"price-from"}
              >
                {"От"}
              </label>
              <input
                className={"catalog-filters__input"}
                id={"price-from"}
                name={"price-from"}
                type={"number"}
                min={"0"}
                step={"0.01"}
                placeholder={"0"}
                value={c.draft.min}
                onChange={(e) => c.change("min", e.target.value)}
              />
              <label className={"catalog-filters__label"} htmlFor={"price-to"}>
                {"До"}
              </label>
              <input
                className={"catalog-filters__input"}
                id={"price-to"}
                name={"price-to"}
                type={"number"}
                min={"0"}
                step={"0.01"}
                placeholder={"100000"}
                value={c.draft.max}
                onChange={(e) => c.change("max", e.target.value)}
              />
            </fieldset>
            <label htmlFor={"catalog-sort"}>{"Сортировка"}</label>
            <select
              className={"catalog-filters__input"}
              id={"catalog-sort"}
              value={c.draft.sort}
              onChange={(e) => c.change("sort", e.target.value)}
            >
              <option value={"default"}>{"По умолчанию"}</option>
              <option value={"price-asc"}>{"Сначала дешевле"}</option>
              <option value={"price-desc"}>{"Сначала дороже"}</option>
              <option value={"title"}>{"По названию"}</option>
            </select>
            <input
              id={"favorites-only"}
              type={"checkbox"}
              hidden
              checked={c.draft.favoritesOnly}
              onChange={(e) => c.change("favoritesOnly", e.target.checked)}
            />
            <button className={"button button--primary"} type={"submit"}>
              {"Применить"}
            </button>
            <button className={"button button--secondary"} type={"reset"}>
              {"Сбросить"}
            </button>
            <p id={"catalog-error"} role={"alert"} hidden={!c.error}>
              {c.error}
            </p>
            <p id={"favorites-status"} role={"status"}></p>
          </form>
        </aside>
        <section className={"catalog-layout__products"}>
          <h2 className={"catalog-layout__title"}>{"Сохранённые товары"}</h2>
          <div className={"catalog-search"}>
            <label htmlFor={"catalog-search"}>{"Поиск товара"}</label>
            <input
              className={"catalog-filters__input"}
              id={"catalog-search"}
              form={"catalog-filters"}
              type={"search"}
              placeholder={"Название или описание"}
              value={c.query}
              onChange={(e) => c.setQuery(e.target.value)}
            />
          </div>
          <p id="catalog-count" role="status" aria-live="polite">
            {c.countText}
          </p>
          <div
            className={"favorites-empty"}
            id={"catalog-empty"}
            hidden={c.visible.length !== 0}
          >
            <svg
              width={"42"}
              height={"42"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.5"}
              aria-hidden={"true"}
            >
              <path
                d={
                  "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"
                }
              ></path>
            </svg>
            <h2 id={"favorites-empty-title"}>
              {c.favorites.length
                ? "Подходящих товаров не найдено"
                : "В избранном пока пусто"}
            </h2>
            <p id={"favorites-empty-description"}>
              {c.favorites.length
                ? "Измените запрос или сбросьте фильтры, чтобы увидеть сохранённые товары."
                : "Нажмите на сердечко в карточке, чтобы сохранить товар."}
            </p>
            <a className={"button button--primary"} href={"catalog.html"}>
              {"Открыть каталог"}
            </a>
          </div>
          <div className="products-grid">
            {c.visible.map((id) => (
              <ProductCard key={id} id={id} catalog />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
