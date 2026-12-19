import { useSearchResults, ResultLink } from "../components/SiteSearch.jsx";

export default function SearchPage() {
  const s = useSearchResults();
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
              {"Поиск по сайту"}
            </span>
          </li>
        </ol>
      </nav>
      <div className={"personal-page-heading"}>
        <h1>{"Поиск по сайту"}</h1>
        <p id={"site-search-summary"} role={"status"}>
          {s.summary}
        </p>
      </div>
      <section className={"section"} aria-labelledby={"site-search-heading"}>
        <div className={"site-search-filters"} aria-label={"Тип результатов"}>
          <button
            className={"button button--secondary"}
            type={"button"}
            data-search-kind={"all"}
            aria-pressed={s.kind === "all"}
            onClick={() => s.setKind("all")}
          >
            {"Всё на сайте"}
          </button>
          <button
            className={"button button--secondary"}
            type={"button"}
            data-search-kind={"products"}
            aria-pressed={s.kind === "products"}
            onClick={() => s.setKind("products")}
          >
            {"Товары"}
          </button>
          <button
            className={"button button--secondary"}
            type={"button"}
            data-search-kind={"pages"}
            aria-pressed={s.kind === "pages"}
            onClick={() => s.setKind("pages")}
          >
            {"Информация и разделы"}
          </button>
        </div>
        <h2
          className={"site-search-heading"}
          id={"site-search-heading"}
          hidden={s.filtered.length === 0}
        >
          {"Результаты поиска"}
        </h2>
        <div className="site-search-results" id="site-search-results">
          {s.filtered.map((doc) => (
            <ResultLink key={doc.href} doc={doc} />
          ))}
        </div>
        <div
          className={"site-search-empty"}
          id={"site-search-empty"}
          hidden={s.filtered.length > 0}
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
            <circle cx={"10.5"} cy={"10.5"} r={"7"}></circle>
            <path d={"m16 16 5 5"}></path>
          </svg>
          <h2 id={"site-search-empty-title"}>{s.emptyTitle}</h2>
          <p id={"site-search-empty-text"}>{s.emptyText}</p>
          <a className={"button button--primary"} href={"catalog.html"}>
            {"Открыть каталог"}
          </a>
        </div>
      </section>
    </main>
  );
}
