import { ProductCard } from "../components/ProductCard.jsx";
import { useCatalog } from "../hooks/useCatalog.js";

export default function CatalogPage() {
  const c = useCatalog(false);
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
              {"Каталог"}
            </span>
          </li>
        </ol>
      </nav>
      <h1 className={"section"}>{"Каталог товаров"}</h1>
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
            <label className={"catalog-filters__label"}>
              <input
                id={"favorites-only"}
                type={"checkbox"}
                checked={c.draft.favoritesOnly}
                onChange={(e) => c.change("favoritesOnly", e.target.checked)}
              />
              {" Только избранное"}
            </label>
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
          <h2 className={"catalog-layout__title"}>{"Список товаров"}</h2>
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
          <p id={"catalog-empty"} hidden={c.visible.length !== 0}>
            {"Ничего не найдено. Измените условия или нажмите «Сбросить»."}
          </p>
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
