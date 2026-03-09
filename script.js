"use strict";

const numbers = document.querySelectorAll(".number");
const display = document.querySelector("#display");
const clear = document.querySelector(".clear");
const deleteNum = document.querySelector(".delete");
const equal = document.querySelector(".equals");
const operatorBtns = document.querySelectorAll(".operator");

numbers.forEach((button) =>
  button.addEventListener("click", () => (display.value += button.textContent))
);

clear.addEventListener("click", () => (display.value = ""));

deleteNum.addEventListener("click", () => {
  // const allNum = Array.from(display.value);
  // if (allNum.length === 0) return;
  // allNum.pop();
  // display.value = allNum.join("");
  if (display.value === "Error") display.value = "";
  else display.value = display.value.slice(0, -1);
});

equal.addEventListener("click", () => {
  try {
    display.value = eval(display.value).toFixed();
    // display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
});

operatorBtns.forEach((button) => {
  button.addEventListener("click", () => {
    const operator = button.textContent;
    const lastChar = display.value.slice(-1);
    const operators = ["+", "-", "*", "/"];

    if (display.value === "") return;

    if (operators.includes(lastChar)) return;
    // if (typeof +lastChar !== "number") return;

    display.value += operator;
  });
});
