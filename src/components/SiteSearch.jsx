import { useEffect, useMemo, useRef, useState } from "react";
import { find } from "../lib/search.js";
import { formatPrice } from "../lib/product.js";

export function ResultLink({ doc, compact = false }) {
  return (
    <a
      className={compact ? "site-search-suggestion" : "site-search-result"}
      href={doc.href}
    >
      {doc.image && (
        <img
          src={doc.image}
          alt=""
          width={compact ? 44 : 84}
          height={compact ? 44 : 84}
          loading="lazy"
        />
      )}
      <span className="site-search-result__content">
        <span className="site-search-result__kind">{doc.kind}</span>
        <strong>{doc.title}</strong>
        <span className="site-search-result__text">
          {compact
            ? doc.price !== undefined
              ? formatPrice(doc.price)
              : (doc.excerpt || doc.text).slice(0, 95)
            : doc.excerpt || doc.text}
        </span>
        {!compact && doc.price !== undefined && (
          <b className="site-search-result__price">{formatPrice(doc.price)}</b>
        )}
      </span>
    </a>
  );
}
export function HeaderSearch() {
  const [query, setQuery] = useState(() =>
    location.pathname.endsWith("/search.html")
      ? (new URLSearchParams(location.search).get("q") || "")
          .slice(0, 120)
          .trim()
      : "",
  );
  const [expanded, setExpanded] = useState(false);
  const formRef = useRef(null),
    inputRef = useRef(null);
  const results = useMemo(() => find(query.trim()), [query]);
  const show = expanded && !!query.trim();
  useEffect(() => {
    const outside = (event) => {
      if (!formRef.current.contains(event.target)) setExpanded(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  const keyboard = (e) => {
    if (e.key === "Escape") {
      inputRef.current.focus();
      setExpanded(false);
      return;
    }
    if (!show || !["ArrowDown", "ArrowUp"].includes(e.key)) return;
    const links = Array.from(
      formRef.current.querySelectorAll(".site-search-dropdown a:not([hidden])"),
    );
    if (!links.length) return;
    e.preventDefault();
    const index = links.indexOf(document.activeElement);
    if (e.key === "ArrowDown") links[(index + 1) % links.length].focus();
    else if (index <= 0) inputRef.current.focus();
    else links[index - 1].focus();
  };
  return (
    <form
      className="site-search"
      action="search.html"
      method="get"
      role="search"
      ref={formRef}
      onKeyDown={keyboard}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false);
      }}
      onSubmit={(e) => {
        if (!query.trim()) {
          e.preventDefault();
          inputRef.current.focus();
        }
        setExpanded(false);
      }}
    >
      <label className="site-search__label" htmlFor="site-search-input">
        Поиск по сайту
      </label>
      <div className="site-search__field">
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="7" />
          <path d="m16 16 5 5" />
        </svg>
        <input
          id="site-search-input"
          ref={inputRef}
          type="search"
          name="q"
          placeholder="Поиск по всему сайту"
          maxLength="120"
          autoComplete="off"
          required
          aria-controls="site-search-suggestions"
          aria-expanded={show}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setExpanded(true);
          }}
          onFocus={() => setExpanded(true)}
        />
        <button className="site-search__submit" type="submit">
          Найти
        </button>
      </div>
      <div
        className="site-search-dropdown"
        id="site-search-suggestions"
        hidden={!show}
      >
        <p id="site-search-suggestion-status" role="status">
          {results.length
            ? `Найдено: ${results.length}`
            : "Ничего не найдено. Попробуйте другой запрос."}
        </p>
        <ul id="site-search-suggestion-list">
          {results.slice(0, 5).map((doc) => (
            <li key={doc.href}>
              <ResultLink doc={doc} compact />
            </li>
          ))}
        </ul>
        <a
          className="site-search-all"
          id="site-search-all"
          href={`search.html?q=${encodeURIComponent(query.trim())}`}
          hidden={!results.length}
        >
          Все результаты
        </a>
      </div>
    </form>
  );
}
export function useSearchResults() {
  const query = (new URLSearchParams(location.search).get("q") || "")
    .slice(0, 120)
    .trim();
  const [kind, setKind] = useState("all");
  const results = useMemo(() => find(query), [query]);
  const filtered = results.filter(
    (doc) =>
      kind === "all" ||
      (kind === "products" ? doc.kind === "Товар" : doc.kind !== "Товар"),
  );
  useEffect(() => {
    document.title = query
      ? `Поиск: ${query} — Техника.есть`
      : "Поиск по сайту — Техника.есть";
  }, [query]);
  return {
    kind,
    setKind,
    filtered,
    summary: query
      ? `По запросу «${query}» найдено: ${filtered.length}`
      : "Ищите по всему сайту: товарам, характеристикам, контактам, условиям программы и ответам на вопросы.",
    emptyTitle: query ? "Ничего не найдено" : "Что хотите найти?",
    emptyText: query
      ? results.length
        ? "В этом типе результатов совпадений нет. Выберите «Всё на сайте» или измените запрос."
        : "Попробуйте другое слово, название товара, характеристику или тему вопроса."
      : "Введите запрос в строке поиска в шапке. Например: «ноутбук», «бонусы» или «доставка».",
  };
}
