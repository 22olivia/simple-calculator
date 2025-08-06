// DOM elements
const display = document.getElementById("display");
const history = document.getElementById("history");
const buttons = document.querySelectorAll(".btn");
const clear = document.getElementById("clear");
const equals = document.getElementById("equals");

let expression = "";

// Append numbers/operators to expression
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    expression += value;
    display.value = expression;  // Update input field
  });
});

// Clear display and expression
clear.addEventListener("click", () => {
  expression = "";
  display.value = "";
  history.textContent = "";
});

// Calculate the result
equals.addEventListener("click", () => {
  try {
    const result = eval(expression);
    history.textContent = expression + " =";
    display.value = result;
    expression = result.toString();  // Allow chaining
  } catch {
    display.value = "Error";
    history.textContent = "";
    expression = "";
  }
});
