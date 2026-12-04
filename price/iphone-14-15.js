// Прайс iPhone 14 и 15. price — минимальная цена сейчас, prev — в прошлом прайсе.
// Стрелка вниз ставится сама, если price < prev.
window.PRICE = {
  title: 'iPhone 14 и 15',
  date: '04.12.2026',
  size: 'large',
  models: [
    { name: 'iPhone 14 Plus', phone: 'iphone-14-plus', rows: [
      { mem: '512 ГБ', price: 74300, prev: 69900 },
    ]},
    { name: 'iPhone 15', phone: 'iphone-15', rows: [
      { mem: '128 ГБ', price: 60000, prev: 54500 },
      { mem: '256 ГБ', price: 68800, prev: 68800 },
      { mem: '512 ГБ', price: 79100, prev: 79100 },
    ]},
    { name: 'iPhone 15 Plus', phone: 'iphone-15-plus', rows: [
      { mem: '128 ГБ', price: 68800, prev: 66600 },
    ]},
  ],
};
