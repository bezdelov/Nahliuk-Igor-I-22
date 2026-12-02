"use strict";

// Завдання 1. Простий лічильник
console.log("Завдання 1. Числа від 1 до 10:");
let counter = "";
for (let i = 1; i <= 10; i++) {
  counter += i + " ";
}
console.log(counter.trim());

// Завдання 2. Зворотний відлік
console.log("Завдання 2. Зворотний відлік:");
let countdown = 10;
while (countdown >= 1) {
  console.log(countdown);
  countdown--;
}
console.log("Старт!");

// Завдання 3. Парні числа від 2 до 20
console.log("Завдання 3. Парні числа:");
let evenNumbers = "";
for (let number = 2; number <= 20; number += 2) {
  evenNumbers += number + " ";
}
console.log(evenNumbers.trim());

// Завдання 4. Сума чисел від 1 до 10
console.log("Завдання 4. Сума чисел від 1 до 10:");
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log("Сума: " + sum);
