import { useEffect, useRef } from "react";
import { products } from "../data/products.js";
import { formatPrice, getProductStatus } from "../lib/product.js";
import { useShop } from "../components/ShopProvider.jsx";

export default function ProductPage() {
  const { addToCart, setOrderProduct, enquirySuccess, setEnquirySuccess } =
    useShop();
  const requested = new URLSearchParams(location.search).get("id");
  const id = Object.hasOwn(products, requested) ? requested : "ps5";
  const product = products[id];
  const base = product.image.replace(/\.[^.]+$/, "");
  const successRef = useRef(null);
  useEffect(() => {
    document.title = `${product.title} — Техника.есть`;
  }, [product]);
  useEffect(() => {
    if (enquirySuccess) successRef.current.focus();
  }, [enquirySuccess]);
  return (
    <main className={"page"}>
      <nav className={"breadcrumbs"} aria-label={"Хлебные крошки"}>
        <a
          className={"breadcrumbs__back"}
          href={"catalog.html"}
          aria-label={"Вернуться в каталог"}
          title={"Вернуться в каталог"}
        >
          {"←"}
        </a>
        <ol className={"breadcrumbs__list"}>
          <li className={"breadcrumbs__item"}>
            <a className={"breadcrumbs__link"} href={"index.html"}>
              {"Главная"}
            </a>
          </li>
          <li className={"breadcrumbs__item"}>
            <a className={"breadcrumbs__link"} href={"catalog.html"}>
              {"Каталог"}
            </a>
          </li>
          <li className={"breadcrumbs__item"}>
            <span className={"breadcrumbs__current"} aria-current={"page"}>
              {product.shortTitle}
            </span>
          </li>
        </ol>
      </nav>
      <article className={"product-details"}>
        <div className={"product-details__gallery"}>
          <img
            className={"product-details__image"}
            decoding={"async"}
            src={`${base}-600.webp`}
            srcSet={`${base}-320.webp 320w, ${base}-600.webp 600w`}
            alt={product.title}
            width={product.imageWidth}
            height={product.imageHeight}
            sizes={
              "(min-width: 1304px) 554px, (min-width: 768px) calc((100vw - 196px) / 2), calc(100vw - 82px)"
            }
          />
        </div>
        <div className={"product-details__info"}>
          <h1 className={"product-details__title"}>{product.title}</h1>
          <p className={"product-details__rating"}>{product.rating}</p>
          <p className={"product-details__price"}>
            {formatPrice(product.price)}
          </p>
          <p
            className={
              "product-details__stock product-details__stock--available"
            }
          >
            {getProductStatus(product)}
          </p>
          <div className="product-details__actions">
            <button
              className="button button--primary product-card__button"
              type="button"
              data-product={product.title}
              onClick={() => {
                setEnquirySuccess(false);
                setOrderProduct(product.title);
              }}
            >
              Заказать
            </button>
            <button
              className="button button--primary"
              type="button"
              data-add-cart={id}
              onClick={() => addToCart(id)}
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      </article>
      <section className={"section"}>
        <h2 className={"section__title"}>{"Описание"}</h2>
        <p className={"section__text"} id={"product-description"}>
          {product.description}
        </p>
      </section>
      <section className={"section"}>
        <h2 className={"section__title"}>{"Характеристики"}</h2>
        <div
          className={"table-wrapper"}
          role={"region"}
          aria-label={"Характеристики товара, прокручиваемая таблица"}
          tabIndex={"0"}
        >
          <table className={"product-table"}>
            <caption className={"product-table__caption"}>
              {"Характеристики выбранного товара"}
            </caption>
            <thead>
              <tr>
                <th className={"product-table__head"} scope={"col"}>
                  {"Параметр"}
                </th>
                <th className={"product-table__head"} scope={"col"}>
                  {"Значение"}
                </th>
              </tr>
            </thead>
            <tbody id="product-specs">
              {product.specs.map(([name, value]) => (
                <tr className="product-table__row" key={name}>
                  <td className="product-table__cell">{name}</td>
                  <td className="product-table__cell">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <p
        className={"success-message"}
        id={"success-message"}
        role={"status"}
        tabIndex={"-1"}
        hidden={!enquirySuccess}
        ref={successRef}
      >
        {"Заявка проверена. Данные на сервер не отправляются."}
      </p>
    </main>
  );
}
