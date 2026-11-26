// Прайс iPhone 18 Pro и Pro Max. price — минимальная цена сейчас, prev — в прошлом прайсе.
// Стрелка вниз ставится сама, если price < prev.
window.PRICE = {
  title: 'iPhone 18 Pro\nи Pro Max',
  date: '26.11.2026',
  size: 'large',
  models: [
    { name: 'iPhone 18 Pro', phone: 'iphone-18-pro', rows: [
      { mem: '256 ГБ', price: 120500, prev: 116100 },
      { mem: '512 ГБ', price: 142500, prev: 140800 },
      { mem: '1 ТБ', price: 172200, prev: 171600 },
      { mem: '2 ТБ', price: 238700, prev: 226100 },
    ]},
    { name: 'iPhone 18 Pro Max', phone: 'iphone-18-pro-max', rows: [
      { mem: '256 ГБ', price: 128700, prev: 130700 },
      { mem: '512 ГБ', price: 152900, prev: 151300 },
      { mem: '1 ТБ', price: 193100, prev: 192500 },
      { mem: '2 ТБ', price: 244200, prev: 256300 },
    ]},
  ],
};
