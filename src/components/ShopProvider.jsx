import { createContext, useContext, useEffect, useRef, useState } from "react";
import { products } from "../data/products.js";
import {
  readStorage,
  validCart,
  validFavorites,
  validProfile,
  validOrders,
  validLoyalty,
  cartPricing,
} from "../lib/storage.js";

const ShopContext = createContext(null);
const storage = {
  cart: ["tech-shop-cart", {}, validCart],
  favorites: ["tech-shop-favorites", [], validFavorites],
  profile: ["tech-shop-profile", null, validProfile],
  orders: ["tech-shop-orders", [], validOrders],
  loyalty: ["tech-shop-loyalty", null, validLoyalty],
};
function useSavedState(config, notify) {
  const [key, fallback, validate] = config;
  const [value, setValue] = useState(() =>
    validate(readStorage(key, fallback)),
  );
  const currentRef = useRef(value);
  const update = (next) => {
    const result = validate(
      typeof next === "function" ? next(currentRef.current) : next,
    );
    currentRef.current = result;
    setValue(result);
    try {
      localStorage.setItem(key, JSON.stringify(result));
    } catch {
      notify(
        "Не удалось сохранить данные. Изменения действуют до закрытия страницы.",
      );
    }
  };
  useEffect(() => {
    const sync = (event) => {
      if (event.key === key || event.key === null) {
        const next = validate(readStorage(key, fallback));
        currentRef.current = next;
        setValue(next);
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [key, fallback, validate]);
  return [value, update];
}
export function ShopProvider({ children }) {
  const [notice, setNotice] = useState("");
  const timer = useRef();
  const notify = (message) => {
    clearTimeout(timer.current);
    setNotice(message);
    timer.current = setTimeout(() => setNotice(""), 4000);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const [cart, setCart] = useSavedState(storage.cart, notify);
  const [favorites, setFavorites] = useSavedState(storage.favorites, notify);
  const [profile, setProfile] = useSavedState(storage.profile, notify);
  const [orders, setOrders] = useSavedState(storage.orders, notify);
  const [loyalty, setLoyalty] = useSavedState(storage.loyalty, notify);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartFeedback, setCartFeedback] = useState("");
  const [orderProduct, setOrderProduct] = useState(null);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.append(meta);
    }
    meta.content = theme === "dark" ? "#101a14" : "#ffffff";
  }, [theme]);
  useEffect(() => {
    const sync = (e) => {
      if (e.key === "tech-shop-theme" || e.key === null)
        setTheme(e.newValue === "dark" ? "dark" : "light");
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("tech-shop-theme", next);
    } catch {}
  };
  const addToCart = (id) => {
    if (!Object.hasOwn(products, id)) return;
    if ((cart[id] || 0) >= 99) {
      notify("Максимум 99 единиц одного товара.");
      return;
    }
    setCart((current) => ({
      ...current,
      [id]: Math.min(99, (current[id] || 0) + 1),
    }));
    notify(`${products[id].shortTitle} — добавлено в корзину`);
  };
  const changeCart = (id, action) =>
    setCart((current) => {
      const next = { ...current };
      if (!next[id]) return next;
      if (action === "remove" || (action === "decrease" && next[id] === 1))
        delete next[id];
      else next[id] = Math.min(99, next[id] + (action === "increase" ? 1 : -1));
      return next;
    });
  const toggleFavorite = (id) =>
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    );
  const checkout = (useBonuses) => {
    if (!Object.keys(cart).length) return;
    const price = cartPricing(cart, loyalty, useBonuses);
    const order = {
      id: Date.now().toString(36).toUpperCase(),
      items: Object.entries(cart).map(([id, quantity]) => ({
        title: products[id].shortTitle,
        quantity,
        price: products[id].price,
      })),
      ...price,
    };
    if (loyalty.joined)
      setLoyalty({
        ...loyalty,
        points: loyalty.points - price.pointsSpent + price.pointsEarned,
      });
    setOrders((current) => [order, ...current].slice(0, 20));
    setCart({});
    setCartFeedback(
      `Заказ №${order.id} сохранён в браузере и доступен в личном кабинете. Оплата не списывалась.`,
    );
  };
  const value = {
    cart,
    favorites,
    profile,
    orders,
    loyalty,
    setProfile,
    cartOpen,
    setCartOpen,
    cartFeedback,
    addToCart,
    changeCart,
    toggleFavorite,
    checkout,
    joinLoyalty: () => setLoyalty({ ...loyalty, joined: true }),
    theme,
    toggleTheme,
    orderProduct,
    setOrderProduct,
    enquirySuccess,
    setEnquirySuccess,
  };
  return (
    <ShopContext.Provider value={value}>
      {children}
      <p
        className="shop-notice"
        id="shop-notice"
        role="status"
        hidden={!notice}
      >
        {notice}
      </p>
    </ShopContext.Provider>
  );
}
export const useShop = () => useContext(ShopContext);
