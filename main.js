function calculateSum(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both arguments must be numbers');
  }
  return a + b;
}

const result = calculateSum(5, 10);
console.log(`Result is: ${result}`);

const userName = "Anna";
if (userName === "Anna") {
  console.log(`Hello, ${userName}`);
}