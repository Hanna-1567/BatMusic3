// sum.test.js
const sum = require('./sum');

// Тест для перевірки коректного додавання двох чисел
test('adds 1 + 2 to equal 3', () => {
  // Act (Виконання)
  const result = sum(1, 2);

  // Assert (Перевірка)
  expect(result).toBe(3);
});

// Додатковий тест (приклад: додавання від'ємних чисел)
test('adds -1 + 5 to equal 4', () => {
    expect(sum(-1, 5)).toBe(4);
});
