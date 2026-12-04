// Прайс iPhone 18 Pro и Pro Max. price — минимальная цена сейчас, prev — в прошлом прайсе.
// Стрелка вниз ставится сама, если price < prev.
window.PRICE = {
  title: 'iPhone 18 Pro\nи Pro Max',
  date: '04.12.2026',
  size: 'large',
  models: [
    { name: 'iPhone 18 Pro', phone: 'iphone-18-pro', rows: [
      { mem: '256 ГБ', price: 122700, prev: 120500 },
      { mem: '512 ГБ', price: 146900, prev: 142500 },
      { mem: '1 ТБ', price: 184300, prev: 172200 },
      { mem: '2 ТБ', price: 238700, prev: 238700 },
    ]},
    { name: 'iPhone 18 Pro Max', phone: 'iphone-18-pro-max', rows: [
      { mem: '256 ГБ', price: 129300, prev: 128700 },
      { mem: '512 ГБ', price: 151800, prev: 152900 },
      { mem: '1 ТБ', price: 198600, prev: 193100 },
      { mem: '2 ТБ', price: 257400, prev: 244200 },
    ]},
  ],
};
