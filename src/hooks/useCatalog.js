import { useState } from "react";
import { useShop } from "../components/ShopProvider.jsx";
import { products } from "../data/products.js";

export function useCatalog(isFavoritesPage) {
  const { favorites } = useShop();
  const defaults = {
    category: "",
    min: "",
    max: "",
    sort: "default",
    favoritesOnly: isFavoritesPage,
  };
  const [draft, setDraft] = useState(() => {
    const category = new URLSearchParams(location.search).get("category");
    return {
      ...defaults,
      category: [
        "ps5",
        "laptop",
        "airpods",
        "tv",
        "grinder",
        "washer",
        "vacuum",
        "fridge",
      ].includes(category)
        ? category
        : "",
    };
  });
  const [applied, setApplied] = useState(draft);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const visible = Object.keys(products).filter((id) => {
    const item = products[id];
    return (
      `${item.title} ${item.description}`
        .toLocaleLowerCase("ru")
        .includes(query.trim().toLocaleLowerCase("ru")) &&
      (!applied.category || applied.category === (item.category || id)) &&
      item.price >= Number(applied.min || 0) &&
      item.price <= (applied.max === "" ? Infinity : Number(applied.max)) &&
      (!(isFavoritesPage || applied.favoritesOnly) || favorites.includes(id))
    );
  });
  if (applied.sort === "price-asc")
    visible.sort((a, b) => products[a].price - products[b].price);
  if (applied.sort === "price-desc")
    visible.sort((a, b) => products[b].price - products[a].price);
  if (applied.sort === "title")
    visible.sort((a, b) =>
      products[a].title.localeCompare(products[b].title, "ru"),
    );
  const apply = (e) => {
    e.preventDefault();
    if (
      Number(draft.min || 0) > (draft.max === "" ? Infinity : Number(draft.max))
    ) {
      setError(
        "Укажите неотрицательные цены: «От» не должно быть больше «До».",
      );
      return;
    }
    setError("");
    setApplied(draft);
  };
  const reset = (e) => {
    e.preventDefault();
    setDraft(defaults);
    setApplied(defaults);
    setQuery("");
    setError("");
  };
  return {
    draft,
    query,
    setQuery,
    error,
    visible,
    favorites,
    apply,
    reset,
    change: (key, value) =>
      setDraft((current) => ({ ...current, [key]: value })),
    countText: isFavoritesPage
      ? `Найдено товаров: ${visible.length} · В избранном: ${favorites.length}`
      : `Найдено: ${visible.length} из ${Object.keys(products).length}. В избранном: ${favorites.length}.`,
  };
}
