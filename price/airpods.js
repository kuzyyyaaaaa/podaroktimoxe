// Прайс AirPods. price — цена сейчас, prev — в прошлом прайсе.
// Стрелка вниз ставится сама, если price < prev. from: false — цена без «от».
window.PRICE = {
  title: 'AirPods',
  date: '26.11.2026',
  size: 'large',
  memWidth: 445,
  models: [
    { name: 'AirPods 5', rows: [
      { mem: 'Обычные', price: 14900, from: false },
      { mem: 'Wireless', price: 16900, from: false },
    ]},
    { name: 'AirPods 4 (2024)', rows: [
      { mem: 'Обычные', price: 12900, from: false },
      { mem: 'С шумоподавлением', price: 14900, from: false },
    ]},
    { name: 'AirPods Pro 3', rows: [
      { mem: '', price: 21900, from: false },
    ]},
    { name: 'AirPods Max', rows: [
      { mem: '2026', price: 44600 },
      { mem: '2024', price: 42000 },
    ]},
  ],
};
