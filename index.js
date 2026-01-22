// index.js

const add = (...numbers) => {
  return numbers.reduce((sum, num) => sum + num, 0);
};

const multiply = (...numbers) => {
  return numbers.reduce((product, num) => product * num, 1);
};

const subtract = (a, ...numbers) => {
  return numbers.reduce((result, num) => result - num, a);
};

const divide = (a, ...numbers) => {
  return numbers.reduce((result, num) => {
    if (num === 0) throw new Error("Cannot divide by zero");
    return result / num;
  }, a);
};

const power = (base, exponent) => base ** exponent;

const modulus = (a, b) => a % b;

module.exports = {
  add,
  multiply,
  subtract,
  divide,
  power,
  modulus
};
