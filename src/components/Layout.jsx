import { useLayoutEffect, useRef } from "react";
import { ShopActions } from "./ShopActions.jsx";
import { HeaderSearch } from "./SiteSearch.jsx";

export function Header({ active }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const measure = () =>
      document.documentElement.style.setProperty(
        "--sticky-offset",
        `${ref.current.offsetHeight + 16}px`,
      );
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    measure();
    return () => observer.disconnect();
  }, []);
  return (
    <header ref={ref} className={"site-header"}>
      <div className={"site-header__inner"}>
        <a className={"site-header__logo"} href={"index.html"}>
          <img
            className={"site-header__icon"}
            src={"images/store-icon.svg"}
            alt={""}
            width={"40"}
            height={"40"}
          />
          <span>
            {"Техника"}
            <span className={"brand-accent"}>{".есть"}</span>
          </span>
        </a>
        <nav className={"site-nav"} aria-label={"Основная навигация"}>
          <ul className={"site-nav__list"}>
            <li className={"site-nav__item"}>
              <a
                href={"index.html"}
                className={
                  "site-nav__link" +
                  (active === "index.html" ? " site-nav__link--active" : "")
                }
                aria-current={active === "index.html" ? "page" : undefined}
              >
                {"Главная"}
              </a>
            </li>
            <li className={"site-nav__item"}>
              <a
                href={"catalog.html"}
                className={
                  "site-nav__link" +
                  (active === "catalog.html" ? " site-nav__link--active" : "")
                }
                aria-current={active === "catalog.html" ? "page" : undefined}
              >
                {"Каталог"}
              </a>
            </li>
            <li className={"site-nav__item"}>
              <a
                href={"loyalty.html"}
                className={
                  "site-nav__link" +
                  (active === "loyalty.html" ? " site-nav__link--active" : "")
                }
                aria-current={active === "loyalty.html" ? "page" : undefined}
              >
                {"Программа лояльности"}
              </a>
            </li>
            <li className={"site-nav__item"}>
              <a
                href={"about.html"}
                className={
                  "site-nav__link" +
                  (active === "about.html" ? " site-nav__link--active" : "")
                }
                aria-current={active === "about.html" ? "page" : undefined}
              >
                {"О нас"}
              </a>
            </li>
            <li className={"site-nav__item"}>
              <a
                href={"contacts.html"}
                className={
                  "site-nav__link" +
                  (active === "contacts.html" ? " site-nav__link--active" : "")
                }
                aria-current={active === "contacts.html" ? "page" : undefined}
              >
                {"Контакты"}
              </a>
            </li>
          </ul>
        </nav>
        <ShopActions />
        <HeaderSearch />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className={"site-footer"} id={"contacts"}>
      <div className={"site-footer__inner"}>
        <div className={"site-footer__brand"}>
          <a className={"site-footer__logo"} href={"index.html"}>
            <img
              src={"images/store-icon.svg"}
              alt={""}
              width={"36"}
              height={"36"}
            />
            <span>
              {"Техника"}
              <span className={"brand-accent"}>{".есть"}</span>
            </span>
          </a>
          <p>{"Техника, электроника и всё для вашего ритма."}</p>
        </div>
        <nav className={"site-footer__nav"} aria-label={"Навигация в подвале"}>
          <a href={"index.html"}>{"Главная"}</a>
          <a href={"catalog.html"}>{"Каталог"}</a>
          <a href={"loyalty.html"}>{"Программа лояльности"}</a>
          <a href={"about.html"}>{"О нас"}</a>
          <a href={"contacts.html"}>{"Контакты"}</a>
        </nav>
        <div className={"site-footer__contacts"}>
          <h2>{"Контакты"}</h2>
          <ul>
            <li>
              <svg
                width={"18"}
                height={"18"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                aria-hidden={"true"}
              >
                <path
                  d={"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"}
                ></path>
                <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
              </svg>
              <span>{"г. Москва, Цветной бульвар, д. 2"}</span>
            </li>
            <li>
              <svg
                width={"18"}
                height={"18"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                aria-hidden={"true"}
              >
                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                <path d={"M12 7v5l3 2"}></path>
              </svg>
              <span>{"Приём звонков: 9:00–19:00"}</span>
            </li>
            <li>
              <svg
                width={"18"}
                height={"18"}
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
              <a href={"tel:+79000000000"}>{"+7 (900) 000-00-00"}</a>
            </li>
            <li>
              <svg
                width={"18"}
                height={"18"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                aria-hidden={"true"}
              >
                <rect
                  x={"3"}
                  y={"5"}
                  width={"18"}
                  height={"14"}
                  rx={"2"}
                ></rect>
                <path d={"m3 6 9 7 9-7"}></path>
              </svg>
              <a href={"mailto:info@example.com"}>{"info@example.com"}</a>
            </li>
          </ul>
          <div
            className={"site-footer__socials"}
            aria-label={"Социальные сети"}
          >
            <a
              href={"https://t.me/tehnika_est_placeholder_8f4c2"}
              target={"_blank"}
              rel={"noopener noreferrer"}
              aria-label={"Telegram — открыть в новой вкладке"}
            >
              <span className={"social-icon social-icon--telegram"}>
                <img
                  src={"images/telegram-icon.png"}
                  alt={""}
                  width={"40"}
                  height={"40"}
                  loading={"lazy"}
                  decoding={"async"}
                />
              </span>
              {"Telegram"}
            </a>
            <a
              href={"https://max.ru/tehnika_est_placeholder_8f4c2"}
              target={"_blank"}
              rel={"noopener noreferrer"}
              aria-label={"MAX — открыть в новой вкладке"}
            >
              <span className={"social-icon social-icon--max"}>
                <img
                  src={"images/max-icon.png"}
                  alt={""}
                  width={"24"}
                  height={"24"}
                  loading={"lazy"}
                  decoding={"async"}
                />
              </span>
              {"MAX"}
            </a>
          </div>
        </div>
        <div className={"site-footer__bottom"}>
          {"© 2026 Техника.есть. Все права защищены."}
        </div>
      </div>
    </footer>
  );
}
