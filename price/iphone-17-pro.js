// Прайс iPhone 17 Pro и Pro Max. price — минимальная цена сейчас, prev — в прошлом прайсе.
// Стрелка вниз ставится сама, если price < prev.
window.PRICE = {
  title: 'iPhone 17 Pro\nи Pro Max',
  date: '04.12.2026',
  size: 'large',
  models: [
    { name: 'iPhone 17 Pro', phone: 'iphone-17-pro', rows: [
      { mem: '256 ГБ', price: 104200, prev: 102000 },
      { mem: '512 ГБ', price: 124300, prev: 122100 },
      { mem: '1 ТБ', price: 134200, prev: 134200 },
    ]},
    { name: 'iPhone 17 Pro Max', phone: 'iphone-17-pro-max', rows: [
      { mem: '256 ГБ', price: 109600, prev: 106200 },
      { mem: '512 ГБ', price: 127600, prev: 123800 },
      { mem: '1 ТБ', price: 147400, prev: 144100 },
      { mem: '2 ТБ', price: 159000, prev: 159000 },
    ]},
  ],
};
