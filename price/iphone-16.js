// Прайс iPhone 16. price — минимальная цена сейчас, prev — в прошлом прайсе.
// Стрелка вниз ставится сама, если price < prev.
window.PRICE = {
  title: 'Линейка iPhone 16',
  date: '04.12.2026',
  models: [
    { name: 'iPhone 16e', phone: 'iphone-16e', rows: [
      { mem: '128 ГБ', price: 52300, prev: 49000 },
      { mem: '256 ГБ', price: 56000, prev: 52300 },
      { mem: '512 ГБ', price: 65500, prev: 63800 },
    ]},
    { name: 'iPhone 16', phone: 'iphone-16', rows: [
      { mem: '128 ГБ', price: 66000, prev: 64900 },
    ]},
    { name: 'iPhone 16 Plus', phone: 'iphone-16-plus', rows: [
      { mem: '128 ГБ', price: 77600, prev: 74300 },
      { mem: '256 ГБ', price: 88000, prev: 85300 },
    ]},
    { name: 'iPhone 16 Pro', phone: 'iphone-16-pro', rows: [
      { mem: '128 ГБ', price: 93500, prev: 89300 },
      { mem: '512 ГБ', price: 121600, prev: 116100 },
    ]},
    { name: 'iPhone 16 Pro Max', phone: 'iphone-16-pro-max', rows: [
      { mem: '256 ГБ', price: 109500, prev: 104000 },
      { mem: '512 ГБ', price: 119400, prev: 118300 },
    ]},
  ],
};
