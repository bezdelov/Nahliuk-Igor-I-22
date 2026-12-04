"use strict";

function readNumber(question) {
  const input = prompt(question);
  if (input === null) return { status: "cancel" };
  if (input.trim() === "") return { status: "empty" };
  const value = Number(input);
  if (Number.isNaN(value)) return { status: "notNumber" };
  return { status: "ok", value: value };
}

function showInputError(result) {
  if (result.status === "cancel") console.log("Введення скасовано");
  else if (result.status === "empty") console.log("Ви нічого не ввели");
  else if (result.status === "notNumber") console.log("Потрібно ввести число");
}

const taskInput = readNumber("Введи номер завдання від 1 до 8:");

if (taskInput.status !== "ok") {
  showInputError(taskInput);
} else if (!Number.isInteger(taskInput.value) || taskInput.value < 1 || taskInput.value > 8) {
  console.log("Введи ціле число від 1 до 8");
} else {
  const task = taskInput.value;

  // завдання 1
  if (task === 1) {
    const input = readNumber("Введи ціле число:");
    if (input.status !== "ok") showInputError(input);
    else if (!Number.isInteger(input.value)) console.log("Потрібно ввести ціле число");
    else if (input.value % 2 === 0) console.log("Число " + input.value + " парне");
    else console.log("Число " + input.value + " непарне");
  }

  // завдання 2
  else if (task === 2) {
    const input = readNumber("Введи число:");
    if (input.status !== "ok") showInputError(input);
    else if (input.value > 0) console.log("Число " + input.value + " додатне");
    else if (input.value < 0) console.log("Число " + input.value + " від'ємне");
    else console.log("Це нуль");
  }

  // завдання 3
  else if (task === 3) {
    const first = readNumber("Введи перше число:");
    if (first.status !== "ok") showInputError(first);
    else {
      const second = readNumber("Введи друге число:");
      if (second.status !== "ok") showInputError(second);
      else if (first.value > second.value) console.log("Більше число: " + first.value);
      else if (second.value > first.value) console.log("Більше число: " + second.value);
      else console.log("Числа рівні");
    }
  }

  // завдання 4
  else if (task === 4) {
    const input = readNumber("Введи оцінку від 1 до 12:");
    if (input.status !== "ok") showInputError(input);
    else if (!Number.isInteger(input.value) || input.value < 1 || input.value > 12) console.log("Оцінка має бути цілим числом від 1 до 12");
    else if (input.value <= 3) console.log("Початковий рівень");
    else if (input.value <= 6) console.log("Середній рівень");
    else if (input.value <= 9) console.log("Достатній рівень");
    else console.log("Високий рівень");
  }

  // завдання 5
  else if (task === 5) {
    const input = readNumber("Введи номер місяця від 1 до 12:");
    if (input.status !== "ok") showInputError(input);
    else if (!Number.isInteger(input.value) || input.value < 1 || input.value > 12) console.log("Такого місяця немає");
    else if (input.value === 12 || input.value === 1 || input.value === 2) console.log("Зима");
    else if (input.value >= 3 && input.value <= 5) console.log("Весна");
    else if (input.value >= 6 && input.value <= 8) console.log("Літо");
    else console.log("Осінь");
  }

  // завдання 6
  else if (task === 6) {
    const input = readNumber("Введи температуру повітря у градусах:");
    if (input.status !== "ok") showInputError(input);
    else if (input.value < -10) console.log("Дуже холодно, краще залишитися вдома");
    else if (input.value >= -10 && input.value <= 0) console.log("Зимова куртка, шапка й рукавиці");
    else if (input.value > 0 && input.value <= 10) console.log("Демісезонна куртка");
    else if (input.value > 10 && input.value <= 20) console.log("Светр або вітровка");
    else console.log("Футболка");
  }

  // завдання 7
  else if (task === 7) {
    const input = readNumber("Введи рік:");
    if (input.status !== "ok") showInputError(input);
    else if (!Number.isInteger(input.value) || input.value <= 0) console.log("Введи додатний цілий рік");
    else {
      const year = input.value;
      const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      if (isLeap) console.log(year + " — високосний рік");
      else console.log(year + " — звичайний рік");
    }
  }

  завдання 8
  else if (task === 8) {
    const ageInput = readNumber("Введи свій вік:");
    if (ageInput.status !== "ok") showInputError(ageInput);
    else if (!Number.isInteger(ageInput.value) || ageInput.value < 0) console.log("Вік має бути невід'ємним цілим числом");
    else {
      const isWeekend = confirm("Сьогодні вихідний?");
      const isStudent = confirm("Ти студент/студентка?");
      const basePrice = isWeekend ? 200 : 150;
      let price;
      if (ageInput.value < 6) price = 0;
      else if (ageInput.value <= 17 || ageInput.value >= 60) price = basePrice * 0.7;
      else if (isStudent) price = basePrice * 0.8;
      else price = basePrice;
      console.log("Вартість квитка: " + price + " грн");
    }
  }

}