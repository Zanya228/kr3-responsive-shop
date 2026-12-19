import { useEffect, useRef } from "react";
import { products } from "../data/products.js";
import { useShop } from "./ShopProvider.jsx";

export function HeartIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}
export function ProductCard({ id, catalog = false }) {
  const { favorites, toggleFavorite, addToCart } = useShop();
  const item = products[id];
  const favorite = favorites.includes(id);
  const ref = useRef(null);
  useEffect(() => {
    if (!catalog || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let animation;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        animation = ref.current.animate(
          [
            { opacity: 0, transform: "translateY(22px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 450, easing: "ease-out" },
        );
        observer.disconnect();
      },
      { threshold: 0.08 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [catalog]);
  const base = item.image.replace(/\.[^.]+$/, "");
  const sizes = catalog
    ? "(min-width: 1304px) 305px, (min-width: 1200px) calc((100vw - 390px) / 3), (min-width: 1024px) calc((100vw - 368px) / 2), (min-width: 600px) calc((100vw - 82px) / 2), calc(100vw - 34px)"
    : "(min-width: 1304px) 293px, (min-width: 1024px) calc((100vw - 130px) / 4), (min-width: 600px) calc((100vw - 82px) / 2), calc(100vw - 34px)";
  return (
    <article className="product-card" data-id={id} ref={ref}>
      <img
        className="product-card__image"
        src={`${base}-320.webp`}
        srcSet={`${base}-320.webp 320w, ${base}-600.webp 600w`}
        sizes={sizes}
        alt={item.title}
        width={item.imageWidth}
        height={item.imageHeight}
        loading="lazy"
        decoding="async"
      />
      <h3 className="product-card__title">
        <a className="product-card__link" href={`product.html?id=${id}`}>
          {item.title}
        </a>
      </h3>
      <p className="product-card__description">{item.cardDescription}</p>
      <p className="product-card__price">
        {new Intl.NumberFormat("ru-RU")
          .format(item.price)
          .replaceAll("\u00a0", " ")}{" "}
        ₽
      </p>
      <div className="product-card__purchase">
        <div className="product-card__rating-row">
          <span className="product-card__rating">{item.cardRating}</span>
          <button
            className="button favorite-button product-card__favorite"
            type="button"
            data-favorite={id}
            aria-pressed={favorite}
            aria-label={`${favorite ? "Убрать из избранного" : "Добавить в избранное"}: ${item.shortTitle}`}
            title={favorite ? "Убрать из избранного" : "Добавить в избранное"}
            onClick={() => toggleFavorite(id)}
          >
            <HeartIcon />
          </button>
        </div>
        <button
          className="button button--primary product-card__add"
          type="button"
          data-add-cart={id}
          onClick={() => addToCart(id)}
        >
          Добавить в корзину
        </button>
      </div>
    </article>
  );
}
