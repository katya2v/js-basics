// Завдання на змінні
let temperature = 24;
console.log("Температура: ", temperature);

let bookName;
console.log("Назва книжки: ", bookName);

const length = 3;
const width = 4;
console.log("Довжина: ", length, "Ширина: ", width);

const area = length * width;
console.log("Площа прямокутника: ", area);

const isTriangle = false;
console.log("Чи є фігура трикутником: ", isTriangle);

const element = null;
console.log("Елемент: ", element);

// Завдання на змінні та арифметичні оператори
let a = 5;
let b = 7;
console.log("Множення: ", a * b);

let x = 20;
let y = 4;
console.log("Ділення: ", x / y);

let num1 = 10;
let num2 = 15;
console.log("Сума: ", num1 + num2);

let number = 11;
let flag = true;
let text = "js";
let strNumber = "100";
console.log(number, flag, text, strNumber);

let num = 1;
num += 11;
num -= 11;
num *= 11;
num /= 11;
num++;
num--;
console.log("Результат: ", num);

// Завдання на введення/виведння
let num3 = Number(prompt("Введіть число: "));
let square = num3 * num3;
alert("Квадрат числа: " + square);

let c = prompt("Введіть перше число: ");
let d = prompt("Введіть друге число: ");
let avarage = (Number(c) + Number(d)) / 2;
alert("Середнє арифметичне: " + avarage);

let minutes = prompt("Введіть кількість хвилин: ");
let second = minutes * 60;
alert(minutes + "хвилин = " + second + " секунд ");

let greeting = "Hello, ";
let userName = prompt("Ввежіть своє ім'я: ");
alert(greeting + userName + "!");
