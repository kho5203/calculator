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
