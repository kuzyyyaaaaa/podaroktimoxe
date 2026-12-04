// Прайс iPhone 17, 17e и Air. price — минимальная цена сейчас, prev — в прошлом прайсе.
// Стрелка вниз ставится сама, если price < prev.
window.PRICE = {
  title: 'iPhone 17, 17E и Air',
  date: '04.12.2026',
  size: 'large',
  models: [
    { name: 'iPhone 17e', phone: 'iphone-17e', rows: [
      { mem: '256 ГБ', price: 66600, prev: 64400 },
      { mem: '512 ГБ', price: 82000, prev: 75400 },
    ]},
    { name: 'iPhone 17', phone: 'iphone-17', rows: [
      { mem: '256 ГБ', price: 81100, prev: 79200 },
      { mem: '512 ГБ', price: 103400, prev: 99600 },
    ]},
    { name: 'iPhone Air', phone: 'iphone-air', rows: [
      { mem: '256 ГБ', price: 85800, prev: 82000 },
      { mem: '512 ГБ', price: 97600, prev: 87500 },
      { mem: '1 ТБ', price: 106700, prev: 97900 },
    ]},
  ],
};
