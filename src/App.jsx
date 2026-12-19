import { useEffect, useLayoutEffect } from "react";
import { ShopProvider } from "./components/ShopProvider.jsx";
import { Header, Footer } from "./components/Layout.jsx";
import { Cart } from "./components/Cart.jsx";
import { Chat } from "./components/Chat.jsx";
import { ScrollTop } from "./components/ScrollTop.jsx";
import { OrderDialog } from "./components/OrderDialog.jsx";
import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactsPage from "./pages/ContactsPage.jsx";
import LoyaltyPage from "./pages/LoyaltyPage.jsx";
import AccountPage from "./pages/AccountPage.jsx";
import OrderPage from "./pages/OrderPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import { pages } from "./data/pages.js";
import { products } from "./data/products.js";
import {
  formatPrice,
  calculateDiscount,
  getProductStatus,
  getShortDescription,
} from "./lib/product.js";

const components = {
  index: HomePage,
  catalog: CatalogPage,
  favorites: FavoritesPage,
  product: ProductPage,
  about: AboutPage,
  contacts: ContactsPage,
  loyalty: LoyaltyPage,
  account: AccountPage,
  order: OrderPage,
  search: SearchPage,
};
export default function App() {
  const requested =
    location.pathname
      .split("/")
      .pop()
      .replace(/\.html$/, "") || "index";
  const page = Object.hasOwn(components, requested) ? requested : "index";
  const Page = components[page];
  useLayoutEffect(() => {
    document.body.className = pages[page].bodyClass;
    document.title = pages[page].title;
  }, [page]);
  useEffect(() => {
    const openAnswer = () => {
      let id;
      try {
        id = decodeURIComponent(location.hash.slice(1));
      } catch {
        return;
      }
      if (!id) return;
      const target = document.getElementById(id);
      if (target?.tagName === "DETAILS") target.open = true;
      requestAnimationFrame(() =>
        target?.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    };
    openAnswer();
    window.addEventListener("hashchange", openAnswer);
    return () => window.removeEventListener("hashchange", openAnswer);
  }, []);
  useEffect(() => {
    const item = { ...products.ps5, discountPercent: 10 };
    const discount = calculateDiscount(item.price, item.discountPercent);
    console.group("Расчёт стоимости товара");
    console.log("Объект товара:", item);
    console.log("Цена:", formatPrice(item.price));
    console.log("Скидка:", formatPrice(discount));
    console.log("Цена со скидкой:", formatPrice(item.price - discount));
    console.log("Статус:", getProductStatus(item));
    console.log("Краткое описание:", getShortDescription(item));
    console.groupEnd();
  }, []);
  const active = ["product", "favorites"].includes(page)
    ? "catalog.html"
    : `${page}.html`;
  return (
    <ShopProvider>
      <Header active={active} />
      <Page />
      <Footer />
      <ScrollTop />
      <Cart />
      <OrderDialog />
      <Chat />
    </ShopProvider>
  );
}
