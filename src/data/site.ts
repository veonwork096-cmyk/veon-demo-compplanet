// Client facts for the homepage. Source: veon/client.json and the client's own pages (homepage, 27.11.2026).
// Nothing here is invented: no ratings, reviews, years or counts beyond what the client publishes.

export const contacts = {
  phoneHref: "tel:+380771031387",
  phoneText: "+38 077 103 13 87",
  hoursShort: "Пн–Нд 10–18",
  hours: "Пн–Нд 10:00–18:00",
  email: "client@compplanet.com",
  address: "Львів, вул. Генерала Чупринки, 56а",
  mapHref: "https://www.google.com/maps/search/?api=1&query=%D0%9B%D1%8C%D0%B2%D1%96%D0%B2%2C%20%D0%B2%D1%83%D0%BB.%20%D0%93%D0%B5%D0%BD%D0%B5%D1%80%D0%B0%D0%BB%D0%B0%20%D0%A7%D1%83%D0%BF%D1%80%D0%B8%D0%BD%D0%BA%D0%B8%2C%2056%D0%B0",
} as const;

export const FUTURE = "Розділ у розробці";

export type ConditionClass = "Новий" | "А" | "Б";
export type Category = "laptops" | "desktops";

export interface Product {
  category: Category;
  type: string;
  model: string;
  cls: ConditionClass;
  specs: { label: string; value: string }[];
  price: number;
  stock: number;
  img: string;
}

export const classInfo: Record<ConditionClass, { name: string; tip: string }> = {
  "Новий": { name: "Новий", tip: "Не використовувався. У назві — позначка «Новий»." },
  "А": { name: "Клас А", tip: "Дуже гарний стан, без технічних дефектів." },
  "Б": { name: "Клас Б", tip: "Помітні сліди використання, кожен недолік — на фото." },
};

const s = (label: string, value: string) => ({ label, value });

export const products: Product[] = [
  { category: "laptops", type: "Ноутбук", model: "Fujitsu Lifebook S792", cls: "Б", price: 4313, stock: 1, img: "fujitsu-lifebook-s792",
    specs: [s("Процесор", "Intel Core i5-3340M"), s("Пам’ять", "4 ГБ DDR3"), s("Накопичувач", "без накопичувача"), s("Екран", "13″, 1366×768 TN")] },
  { category: "laptops", type: "Ноутбук", model: "Dell Inspiron 14 5440", cls: "Б", price: 24707, stock: 1, img: "dell-inspiron-14-5440",
    specs: [s("Процесор", "Intel Core 5 120U"), s("Пам’ять", "8 ГБ DDR5"), s("Накопичувач", "1000 ГБ SSD M.2"), s("Екран", "14″, 1920×1200 WVA")] },
  { category: "laptops", type: "Ультрабук", model: "Lenovo ThinkPad X1 Carbon Gen8", cls: "Б", price: 17811, stock: 15, img: "lenovo-thinkpad-x1-carbon-gen8",
    specs: [s("Процесор", "Intel Core i7-10610U"), s("Пам’ять", "16 ГБ DDR3"), s("Накопичувач", "256 ГБ SSD"), s("Екран", "14″, 1920×1080 IPS, сенсорний")] },
  { category: "laptops", type: "Ноутбук", model: "Terra Mobile 1513", cls: "Б", price: 5374, stock: 1, img: "terra-mobile-1513",
    specs: [s("Процесор", "Intel Core i3-4005U"), s("Пам’ять", "4 ГБ DDR3"), s("Накопичувач", "120 ГБ SSD"), s("Екран", "15,6″, 1366×768 TN"), s("Акумулятор", "без акумулятора")] },
  { category: "laptops", type: "Ноутбук", model: "HP OmniBook Ultra 14-fd0023dx", cls: "А", price: 59122, stock: 1, img: "hp-omnibook-ultra-14",
    specs: [s("Процесор", "AMD Ryzen AI 9 HX 375"), s("Пам’ять", "32 ГБ DDR5"), s("Накопичувач", "2000 ГБ SSD"), s("Екран", "14″, 2560×1440 IPS, сенсорний")] },
  { category: "desktops", type: "Моноблок", model: "Asus ET2013IUKI", cls: "Б", price: 4214, stock: 1, img: "asus-et2013iuki",
    specs: [s("Процесор", "Intel Core i3-3240"), s("Пам’ять", "4 ГБ DDR3"), s("Накопичувач", "500 ГБ HDD"), s("Екран", "20″, 1600×900 TN")] },
  { category: "desktops", type: "Неттоп USFF", model: "HP EliteDesk 400 G2 Desktop Mini", cls: "А", price: 7411, stock: 1, img: "hp-elitedesk-400-g2-mini",
    specs: [s("Процесор", "Intel Core i5-6500T"), s("Пам’ять", "8 ГБ DDR4"), s("Накопичувач", "240 ГБ SSD"), s("Комплект", "з блоком живлення")] },
  { category: "desktops", type: "ПК Tower", model: "Gresso Tower", cls: "Б", price: 4679, stock: 1, img: "gresso-tower-i5-2320",
    specs: [s("Процесор", "Intel Core i5-2320"), s("Пам’ять", "8 ГБ DDR3"), s("Накопичувач", "500 ГБ HDD"), s("Відеокарта", "GeForce GT 240, 1 ГБ")] },
  { category: "desktops", type: "Неттоп USFF", model: "HP EliteDesk 800 G1", cls: "Б", price: 4990, stock: 1, img: "hp-elitedesk-800-g1-usff",
    specs: [s("Процесор", "Intel Core i5-4570S"), s("Пам’ять", "8 ГБ DDR3"), s("Накопичувач", "120 ГБ SSD")] },
  { category: "desktops", type: "ПК Tower", model: "Bluechip Tower", cls: "Б", price: 4381, stock: 1, img: "bluechip-tower-i5-4690s",
    specs: [s("Процесор", "Intel Core i5-4690S"), s("Пам’ять", "8 ГБ DDR3"), s("Накопичувач", "128 ГБ SSD + 500 ГБ HDD")] },
];

export const categories: { id: Category; tab: string; all: string; groups: string[] }[] = [
  { id: "laptops", tab: "Ноутбуки", all: "Усі ноутбуки", groups: ["Ультрабуки", "Ігрові ноутбуки", "Мобільні робочі станції", "Бренди"] },
  { id: "desktops", tab: "Системні блоки", all: "Усі системні блоки", groups: ["Tower", "Desktop", "SFF", "USFF (неттопи)", "Моноблоки"] },
];

export const formatPrice = (n: number) => n.toLocaleString("uk-UA").replace(/\s/g, " ") + " грн";

export const faq: { q: string; a: string }[] = [
  { q: "Як дізнатися клас стану за назвою товару?", a: "Позначки «Новий» і «Клас Б» стоять у назві. Якщо позначки немає — це клас А. Класу C у нас немає." },
  { q: "Чи можна подовжити гарантію?", a: "Так. Базова гарантія — 6 місяців від отримання, її можна платно подовжити до 12 або 18 місяців." },
  { q: "Як перевірити системний блок без монітора?", a: "Якщо замовляєте лише системний блок, можливість підключити власний монітор для перевірки краще заздалегідь уточнити на відділенні «Нової пошти»." },
  { q: "Чи є розстрочка або оплата частинами?", a: "Ні, розстрочки й оплати частинами немає. Оплата — при отриманні або на рахунок ФОП; передоплата не обов’язкова." },
  { q: "Чи приймаєте техніку в обмін (trade-in)?", a: "Ні, trade-in не приймаємо: ми лише продаємо техніку." },
];
