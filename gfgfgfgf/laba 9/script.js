"use strict";

console.log("JavaScript успішно підключено!");

const studentName = "Ім'я студента";
const studentAge = 17;
const averageGrade = 10.5;
const isStudent = true;
let valueWithoutValue;
const emptyValue = null;
const bigNumber = 12345678901234567890n;
const studentId = Symbol("studentId");

console.log("Завдання 2. Змінні та їхні типи:");
console.table([
  { назва: "Ім'я", значення: studentName, тип: typeof studentName },
  { назва: "Вік", значення: studentAge, тип: typeof studentAge },
  { назва: "Середній бал", значення: averageGrade, тип: typeof averageGrade },
  { назва: "Студент", значення: isStudent, тип: typeof isStudent },
  { назва: "Без значення", значення: valueWithoutValue, тип: typeof valueWithoutValue },
  { назва: "null", значення: emptyValue, тип: typeof emptyValue },
  { назва: "Велике ціле число", значення: bigNumber, тип: typeof bigNumber },
  { назва: "Унікальний ідентифікатор", значення: studentId, тип: typeof studentId }
]);
console.log("Примітка: typeof null повертає 'object' — це особливість JavaScript.");

const conversions = [
  { назва: 'Number("125")', input: "125", result: Number("125") },
  { назва: 'Number("15.75")', input: "15.75", result: Number("15.75") },
  { назва: "String(250)", input: 250, result: String(250) },
  { назва: "String(true)", input: true, result: String(true) },
  { назва: 'Boolean("false")', input: "false", result: Boolean("false") },
  { назва: "Boolean(0)", input: 0, result: Boolean(0) },
  { назва: "Boolean(1)", input: 1, result: Boolean(1) },
  { назва: "Number(null)", input: null, result: Number(null) },
  { назва: 'Number("45px")', input: "45px", result: Number("45px") },
  { назва: 'Number("12.5kg")', input: "12.5kg", result: Number("12.5kg") }
];
console.log("Завдання 3. Результати перетворень:");
console.table(conversions.map(item => ({
  приклад: item.назва,
  початкове_значення: item.input,
  тип_початкового: typeof item.input,
  результат: item.result,
  тип_результату: typeof item.result
})));
console.log("NaN у двох останніх прикладах означає, що весь текст не вдалося перетворити на число.");

const firstText = "25";
const secondText = "5";
const firstNumber = Number(firstText);
const secondNumber = Number(secondText);

console.log("Завдання 4. Дії після перетворення рядків на числа:");
console.log("Сума:", firstNumber + secondNumber);
console.log("Різниця:", firstNumber - secondNumber);
console.log("Добуток:", firstNumber * secondNumber);
console.log('"25" + "5" без перетворення:', firstText + secondText);
console.log("Це склеювання рядків, тому результат — '255', а не число 30.");

console.log("Завдання 5. Перевірка перетворень:");
console.table([
  { вираз: 'Number("hello")', результат: Number("hello"), тип: typeof Number("hello") },
  { вираз: 'Number("")', результат: Number(""), тип: typeof Number("") },
  { вираз: 'Boolean("0")', результат: Boolean("0"), тип: typeof Boolean("0") },
  { вираз: 'Boolean("")', результат: Boolean(""), тип: typeof Boolean("") },
  { вираз: "String(null)", результат: String(null), тип: typeof String(null) },
  { вираз: '"10" + 5', результат: "10" + 5, тип: typeof ("10" + 5) },
  { вираз: '"10" - 5', результат: "10" - 5, тип: typeof ("10" - 5) },
  { вираз: "typeof null", результат: typeof null, тип: typeof (typeof null) }
]);
