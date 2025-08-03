// Starter examples (function output expectations are provided in README)

// Start coding here...
// 1. Function factory for multiplier
const makeMultiplier = factor => {
  return number => number * factor;
};

// 2. Function factory for greeter
const makeGreeter = greeting => {
  return name => `${greeting}, ${name}!`;
};

const double = makeMultiplier(2);
const resultMultiply = double(5); // 10

const sayHi = makeGreeter("Hi");
const resultGreet = sayHi("Mia"); // "Hi, Mia!"

document.getElementById("multiplyResult").textContent = `double(5) = ${resultMultiply}`;
document.getElementById("greetResult").textContent = sayHi("Mia");
