"use strict";

// Завдання 1
{
  const colors = ["Red", "Blue", "Green", "Yellow", "Purple"];

  console.log("Завдання 1. Масив кольорів:");
  console.log("Увесь масив:", colors);
  console.log("Перший елемент:", colors[0]);
  console.log("Третій елемент:", colors[2]);
  console.log("Останній елемент:", colors[colors.length - 1]);
  console.log("Кількість елементів:", colors.length);
}

// Завдання 2
{
  const numbers = [10, 20, 30, 40, 50];
  numbers[0] = 100;
  numbers[2] = 300;

  console.log("Завдання 2. Оновлений масив:", numbers);
}

// Завдання 3
{
  const fruits = ["Apple", "Banana", "Orange"];

  fruits.push("Kiwi");
  console.log("Після push:", fruits);

  fruits.unshift("Mango");
  console.log("Після unshift:", fruits);

  fruits.pop();
  console.log("Після pop:", fruits);

  fruits.shift();
  console.log("Після shift:", fruits);
}

// Завдання 4
{
  const numbers = [5, 10, 15, 20, 25];
  let sum = 0;

  console.log("Завдання 4. Числа масиву:");
  for (const number of numbers) {
    console.log(number);
    sum += number;
  }

  console.log("Сума:", sum);
}
