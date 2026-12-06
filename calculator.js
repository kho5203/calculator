function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "You cannot divide by zero";
  } else {
    return a / b;
  }
}

function operate(first, operator, second) {
  if (operator === "+") {
    return add(first, second);
  } else if (operator === "-") {
    return subtract(first, second);
  } else if (operator === "*") {
    return multiply(first, second);
  } else {
    return divide(first, second);
  }
}

const allOperators = document.querySelectorAll(".operator");
const allNumbers = document.querySelectorAll(".number");
const clear = document.querySelector(".clear-button");
const equals = document.querySelector(".equals");
const display = document.querySelector(".display");

let operator = "";
let first = "";
let second = "";

allNumbers.forEach((number) => {
  number.addEventListener("click", (event) => {
    //   console.log(event);
    if (operator === "") {
      first += event.target.textContent;
      display.textContent = first;
    } else {
      second += event.target.textContent;
      display.textContent = second;
    }
  });
});

allOperators.forEach((opButton) => {
  opButton.addEventListener("click", (event) => {
    if (first !== "") {
      operator = event.target.textContent;
    }
  });
});
