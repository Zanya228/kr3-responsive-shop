import { useShop } from "./ShopProvider.jsx";

export function ShopActions() {
  const { cart, setCartOpen, theme, toggleTheme } = useShop();
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const themeLabel =
    theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему";
  return (
    <div className={"shop-actions"}>
      <a
        className={"header-icon"}
        id={"open-favorites"}
        href={"favorites.html"}
        aria-label={"Избранное"}
        title={"Избранное"}
        aria-current={
          location.pathname.endsWith("favorites.html") ? "page" : undefined
        }
      >
        <svg
          width={"22"}
          height={"22"}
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
              "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"
            }
          ></path>
        </svg>
      </a>
      <a
        className={"header-icon"}
        id={"open-account"}
        href={"account.html"}
        aria-label={"Личный кабинет"}
        title={"Личный кабинет"}
        aria-current={
          location.pathname.endsWith("account.html") ? "page" : undefined
        }
      >
        <svg
          width={"22"}
          height={"22"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.7"}
          strokeLinecap={"round"}
          aria-hidden={"true"}
        >
          <circle cx={"12"} cy={"7"} r={"4"}></circle>
          <path d={"M4 21v-2a8 8 0 0 1 16 0v2"}></path>
        </svg>
      </a>
      <button
        className={"header-icon theme-toggle"}
        id={"toggle-theme"}
        type={"button"}
        onClick={toggleTheme}
        aria-label={themeLabel}
        title={themeLabel}
        aria-pressed={theme === "dark"}
      >
        <svg
          className={"theme-toggle__moon"}
          width={"22"}
          height={"22"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.7"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
        >
          <path d={"M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"}></path>
        </svg>
        <svg
          className={"theme-toggle__sun"}
          width={"22"}
          height={"22"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.7"}
          strokeLinecap={"round"}
          aria-hidden={"true"}
        >
          <circle cx={"12"} cy={"12"} r={"4"}></circle>
          <path
            d={
              "M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
            }
          ></path>
        </svg>
      </button>
      <button
        className={"button button--primary cart-icon-button"}
        id={"open-cart"}
        type={"button"}
        title={"Корзина"}
        onClick={() => setCartOpen(true)}
        aria-label={`Корзина, товаров: ${count}`}
      >
        <svg
          width={"24"}
          height={"24"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          focusable={"false"}
        >
          <path d={"M3 3h2l2.4 12h11.2l2-8H6"}></path>
          <circle cx={"9"} cy={"20"} r={"1"}></circle>
          <circle cx={"18"} cy={"20"} r={"1"}></circle>
        </svg>
        <span
          className={"cart-icon-button__count"}
          id={"cart-count"}
          aria-hidden={"true"}
        >
          {count}
        </span>
      </button>
    </div>
  );
}
