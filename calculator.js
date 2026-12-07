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

function roundToTwo(num) {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

const allOperators = document.querySelectorAll(".operator");
const allNumbers = document.querySelectorAll(".number");
const clear = document.querySelector(".clear-button");
const equals = document.querySelector(".equals");
const display = document.querySelector(".display");
const decimal = document.querySelector(".decimal");
const backspace = document.querySelector(".backspace");

let operator = "";
let first = "";
let second = "";
let resetScreen = false;

allNumbers.forEach((number) => {
  number.addEventListener("click", (event) => {
    //   console.log(event);
    if (resetScreen === true) {
      first = "";
      resetScreen = false;
    }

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
    if (operator !== "" && first !== "" && second !== "") {
      let calc = operate(Number(first), operator, Number(second));
      if (calc === "You cannot divide by zero") {
        first = "";
        second = "";
        operator = "";
        display.textContent = calc;
      } else {
        first = String(roundToTwo(calc));
        second = "";
        operator = "";
        display.textContent = roundToTwo(calc);
      }
    }

    if (first !== "") {
      operator = event.target.textContent;
    }
    resetScreen = false;
  });
});

equals.addEventListener("click", (event) => {
  if (operator !== "" && first !== "" && second !== "") {
    let result = operate(Number(first), operator, Number(second));
    if (result === "You cannot divide by zero") {
      first = "";
      second = "";
      operator = "";
      display.textContent = result;
    } else {
      first = String(roundToTwo(result));
      second = "";
      operator = "";
      resetScreen = true;
      display.textContent = roundToTwo(result);
    }
  }
});

clear.addEventListener("click", (event) => {
  first = "";
  second = "";
  operator = "";
  display.textContent = "0";
  resetScreen = false;
});

decimal.addEventListener("click", (event) => {
  if (resetScreen === true) {
    first = "0.";
    resetScreen = false;
    display.textContent = first;
  }

  if (operator === "") {
    if (!first.includes(".")) {
      if (first === "") {
        first = "0.";
      } else {
        first += ".";
      }
      display.textContent = first;
    }
  } else {
    if (!second.includes(".")) {
      if (second === "") {
        second = "0.";
      } else {
        second += ".";
      }
      display.textContent = second;
    }
  }
});

backspace.addEventListener("click", (event) => {
  if (resetScreen === true) {
    return;
  }

  if (operator === "") {
    first = first.slice(0, -1);
    display.textContent = first === "" ? "0" : first;
  } else {
    second = second.slice(0, -1);
    display.textContent = second === "" ? "0" : second;
  }
});

document.addEventListener("keydown", (event) => {
  console.log(event);
  const numSymbols = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const opSymbols = ["/", "+", "-", "*"];
  if (numSymbols.includes(event.key)) {
    allNumbers.forEach((number) => {
      if (number.textContent === event.key) {
        number.click();
      }
    });
  }

  if (opSymbols.includes(event.key)) {
    allOperators.forEach((operator) => {
      if (operator.textContent === event.key) {
        operator.click();
      }
    });
  }

  if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    equals.click();
  }

  if (event.key === "Backspace") {
    backspace.click();
  }

  if (event.key === "Escape") {
    clear.click();
  }

  if (event.key === ".") {
    decimal.click();
  }
});
