
const { add, divide } = require('../app');

test('adds numbers correctly', () => {
  expect(add(2, 3)).toBe(5);
});

test('throws error when dividing by zero', () => {
  expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
});


test('integration test: divide sum result', () => {
  expect(divide(add(10, 10), 2)).toBe(10);
});
