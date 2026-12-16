from pathlib import Path
from html.parser import HTMLParser
import json
import re

ROOT = Path(__file__).resolve().parents[1]
PAGES = {
    "index.html": ("Главная — Техника.есть", "главная магазин товары подборки помощь советы"),
    "catalog.html": ("Каталог товаров", "ассортимент техника электроника ноутбуки консоли наушники бытовая"),
    "about.html": ("О нас", "компания магазин сервис информация"),
    "contacts.html": ("Контакты магазина", "контакты телефон адрес почта email доставка поддержка связь гарантия возврат"),
    "loyalty.html": ("Программа лояльности", "бонусы скидки клуб баланс кешбэк начисление списание"),
    "account.html": ("Личный кабинет", "профиль данные история заказов имя"),
    "favorites.html": ("Избранное", "избранные сохраненные товары сердечко"),
    "order.html": ("Оформление заявки", "заявка заказать заказ оформление консультация доставка форма"),
}

class TextParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.ignored = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.ignored += 1

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.ignored = max(0, self.ignored - 1)

    def handle_data(self, data):
        if not self.ignored:
            self.parts.append(data)

def text(html):
    parser = TextParser()
    parser.feed(html)
    return re.sub(r"\s+", " ", " ".join(parser.parts)).strip()

index = []
for filename, (title, keywords) in PAGES.items():
    path = ROOT / filename
    source = path.read_text(encoding="utf-8-sig")
    number = [0]

    def answer_id(match):
        number[0] += 1
        tag = match.group(0)
        if not re.search(r'\bid="', tag):
            tag = tag[:-1] + f' id="faq-answer-{number[0]}">'
        return tag

    updated = re.sub(r'<details\b[^>]*>', answer_id, source)
    if updated != source:
        path.write_text(updated, encoding="utf-8")
    source = updated
    main = re.search(r'<main\b[^>]*>(.*?)</main>', source, re.S).group(1)
    full_text = text(main)
    description = re.search(r'<meta name="description" content="([^"]*)"', source)
    index.append({"title": title, "text": description.group(1) if description else full_text[:220], "content": full_text, "keywords": keywords, "kind": "Раздел", "href": filename})
    for match in re.finditer(r'<details\b([^>]*)>(.*?)</details>', main, re.S):
        identifier = re.search(r'\bid="([^"]+)"', match[1])
        summary = re.search(r'<summary\b[^>]*>(.*?)</summary>', match[2], re.S)
        if identifier and summary:
            content = re.sub(r'<summary\b[^>]*>.*?</summary>', '', match[2], flags=re.S)
            index.append({"title": text(summary[1]), "text": text(content), "content": text(content), "keywords": "вопрос ответ помощь", "kind": "Ответ", "href": filename + "#" + identifier[1]})
    for match in re.finditer(r'<section\b([^>]*)>(.*?)</section>', main, re.S):
        identifier = re.search(r'\bid="([^"]+)"', match[1])
        heading = re.search(r'<h[12]\b[^>]*>(.*?)</h[12]>', match[2], re.S)
        if identifier and heading and identifier[1] not in ("faq", "catalog-filters"):
            content = text(match[2])
            index.append({"title": text(heading[1]), "text": content[:220], "content": content, "keywords": keywords, "kind": "Информация", "href": filename + "#" + identifier[1]})

(ROOT / "js/search-index.js").write_text("const siteSearchIndex = " + json.dumps(index, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(f"Indexed {len(PAGES)} pages and {len(index) - len(PAGES)} information blocks.")
