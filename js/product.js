const productId = new URLSearchParams(window.location.search).get('id');
const product = products[productId] || products.ps5;

document.title = `${product.title} — Учебный интернет-магазин`;

document.querySelector('.breadcrumbs__current').textContent = product.shortTitle;
document.querySelector('.product-details__title').textContent = product.title;
document.querySelector('.product-details__rating').textContent = product.rating;
document.querySelector('.product-details__price').textContent = formatPrice(product.price);
document.getElementById('product-description').textContent = product.description;

const productImage = document.querySelector('.product-details__image');
const imageBase = product.image.replace(/\.[^.]+$/, '');
productImage.sizes = '(min-width: 1164px) 484px, (min-width: 768px) calc((100vw - 196px) / 2), calc(100vw - 66px)';
productImage.srcset = `${imageBase}-320.jpg 320w, ${imageBase}-600.jpg 600w`;
productImage.src = `${imageBase}-600.jpg`;
productImage.alt = product.title;
productImage.width = product.imageWidth;
productImage.height = product.imageHeight;
document.querySelector('.product-details__actions .product-card__button').dataset.product = product.title;
const specsBody = document.getElementById('product-specs');
specsBody.innerHTML = '';

product.specs.forEach(([name, value]) => {
  const row = document.createElement('tr');
  row.className = 'product-table__row';

  [name, value].forEach((text) => {
    const cell = document.createElement('td');
    cell.className = 'product-table__cell';
    cell.textContent = text;
    row.append(cell);
  });

  specsBody.append(row);
});
