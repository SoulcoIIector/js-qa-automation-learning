/week-01-basics
// 11 марта 2025 - Переменные и типы данных
// Учебник: learn.javascript.ru/variables

let userName = 'Тестировщик';
const USER_AGE = 25;
var isActive = true; // устаревшее, не используем

console.log(typeof userName); // "string"
console.log(typeof USER_AGE); // "number"
console.log(typeof isActive); // "boolean"

// Практика: типы данных
console.log(typeof null); // "object" - известный баг JS!
console.log(typeof undefined); // "undefined"
