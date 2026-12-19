import { products } from "../data/products.js";
import { siteSearchIndex } from "../data/search-index.js";
const extra = {
  ps5: "консоль консоли playstation приставка игры",
  laptop: "ноутбук ноутбуки компьютер компьютеры работа учеба",
  airpods: "наушники наушник музыка аудио apple",
  tv: "телевизор телевизоры экран кино",
  grinder: "мясорубка мясорубки кухня фарш",
  washer: "стиральная машина стиральные машины стирка белье",
  vacuum: "пылесос пылесосы уборка дом",
  fridge: "холодильник холодильники продукты кухня",
  robot: "робот пылесос пылесосы уборка дом",
};
const documents = Object.entries(products).map(([id, item]) => ({
  title: item.title,
  text: item.description,
  kind: "Товар",
  href: `product.html?id=${encodeURIComponent(id)}`,
  image: item.image,
  price: item.price,
  content: `${item.description} ${item.specs.map(([key, value]) => `${key}: ${value}`).join(". ")}`,
  keywords: `${extra[id] || ""} ${item.price} ${item.specs.flat().join(" ")}`,
}));
documents.push(...siteSearchIndex);
const normalize = (value) => value.toLocaleLowerCase("ru").replaceAll("ё", "е");
export function find(query) {
  const words = normalize(query)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  if (!words.length) return [];
  return documents
    .map((doc) => {
      const title = normalize(doc.title);
      const corpus = normalize(
        `${doc.title} ${doc.text} ${doc.content || ""} ${doc.keywords}`,
      );
      const score = words.every((word) => corpus.includes(word))
        ? words.reduce(
            (sum, word) => sum + (title.includes(word) ? 20 : 2),
            0,
          ) + (title.includes(normalize(query).trim()) ? 30 : 0)
        : 0;
      return { doc, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ doc }) => {
      const source = doc.content || doc.text;
      const positions = words
        .map((word) => normalize(source).indexOf(word))
        .filter((index) => index >= 0);
      const match = positions.length ? Math.min(...positions) : 0;
      let start = Math.max(0, match - 50);
      if (start > 0) {
        const space = source.indexOf(" ", start);
        if (space !== -1 && space < match) start = space + 1;
      }
      const end = Math.min(source.length, start + 230);
      return {
        ...doc,
        excerpt: `${start ? "…" : ""}${source.slice(start, end).trim()}${end < source.length ? "…" : ""}`,
      };
    });
}
