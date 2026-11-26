// Прайс iPhone 17 Pro и Pro Max. price — минимальная цена сейчас, prev — в прошлом прайсе.
// Стрелка вниз ставится сама, если price < prev.
window.PRICE = {
  title: 'iPhone 17 Pro\nи Pro Max',
  date: '26.11.2026',
  size: 'large',
  models: [
    { name: 'iPhone 17 Pro', phone: 'iphone-17-pro', rows: [
      { mem: '256 ГБ', price: 102000, prev: 101200 },
      { mem: '512 ГБ', price: 122100, prev: 122700 },
      { mem: '1 ТБ', price: 134200, prev: 133100 },
    ]},
    { name: 'iPhone 17 Pro Max', phone: 'iphone-17-pro-max', rows: [
      { mem: '256 ГБ', price: 106200, prev: 106400 },
      { mem: '512 ГБ', price: 123800, prev: 123800 },
      { mem: '1 ТБ', price: 144100, prev: 145200 },
      { mem: '2 ТБ', price: 159000, prev: 161200 },
    ]},
  ],
};
