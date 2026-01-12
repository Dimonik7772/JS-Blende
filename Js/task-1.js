// function checknember() {
//    const number = prompt("wedit czyslo");

//    if (number === 10) {
//       alert(wirno);
//    } else {
//       alert(ne);
//    }
//    console.log(10);
// }

// У змінній min лежить випадкове число від 0 до 59.
// Визначте, в яку чверть години потрапляє
// це число (у першу, другу, третю чи четверту).
// Виведіть в alert відповідне повідомлення, наприклад:
// "10 входить в першу чверть"

// const min = Math.floor(Math.random() * (59 - 0) + 0);

// function god(min) {
//    if (min >= 0 && min <= 15) {
//       return "cia chwylyna w persij czetwerti";
//    } else if (min > 15 && min <= 30) {
//       return "cia chwylyna w drugij czetwerti";
//    } else if (min > 30 && min <= 45) {
//       return "cia chwylyna w tretij czetwerti";
//    } else if (min > 45 && min <= 60) {
//       return "cia chwylyna w cweterij czetwerti";
//    } else {
//       return "pomylka: značennja musyť byty vid 0 do 60";
//    }
// }

// Змінна num може набувати 4 значення: '1', '2', '3' або '4'
// (запитуй це значення у користувача через prompt).
// Якщо вона має значення '1', то у змінну result запишіть 'зима',
// якщо має значення '2' - 'весна' і так далі.
// Розв'яжіть завдання через switch-case.
// Не забудьте про дефолтне значення, на випадок, якщо користувач
// введе в prompt щось інше. В такому випадку result має набувати значення:
// "Вибачте, але ви маєте ввести значення від 1 до 4 включно".
// Значення змінної result виведіть в консоль.

// const num = prompt("Введіть число від 1 до 4");
// let result;
// switch (num) {
//    case "1":
//       result = "zima";
//       break;

//    case "2":
//       result = "wiosna";
//       break;
//    case "3":
//       result = "liato";
//       break;
//    case "4":
//       result = "jesien";
//       break;
//    default:
//       result = "Вибачте, але ви маєте ввести значення від 1 до 4 включно";
// }
// console.log(result);

// Отримуйте від користувача число (кількість хвилин) через prompt
// і виводьте у консоль рядок у форматі годин та хвилин.
// Приклад: користувач вводить в prompt '70' -> в консолі відобразиться '01:10'.
// Корисне посилання для відображення годин та хвилин у потрібному форматі ('01' замість '1'):
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart#examples

// const input = prompt("Введіть кількість хвилин:");
// const totalMinutes = Number(input);

// const hours = Math.floor(totalMinutes / 60);
// const minutes = totalMinutes % 60;

// const formattedHours = String(hours).padStart(2, "0");
// const formattedMinutes = String(minutes).padStart(2, "0");

// console.log(`${formattedHours}:${formattedMinutes}`);

// Напишіть код, який запитуватиме у користувача
// логін за допомогою prompt і виводить результат в консоль браузера

// Після цього додайте перевірку введеного користувачем значення:
// Якщо відвідувач вводить "Адмін",
// то prompt запитує пароль (не забудьте зберігти його у змінну для подальшої перевірки).
// Якщо нічого не ввели або натиснули Cancel,
// Вивести в alert строку "Скасовано"
// В іншому випадку вивести в alert рядок "Я вас не знаю"

// Пароль перевіряти так:
// Якщо введено пароль "Я головний",
// то вивести в alert рядок "Добрий день!",
// в іншому випадку вивести в alert рядок "Невірний пароль!"

// const login = prompt("логін");
// if (login === "Адмін") {
//    const password = prompt("пароль ");

//    if (password === "Я головний") {
//       alert("Добрий день!");
//    } else if (password === null || password === "") {
//       alert("Скасовано");
//    } else {
//       alert("Невірний пароль!");
//    }
// } else if (login === null || login === "") {
//    alert("Скасовано");
// } else {
//    alert("Я вас не знаю");
// }

// Використайте цикл while, щоб вивести в console всі числа від 0 до 20 включно.

// let i = 0;
// while (i <= 20) {
//    console.log(i);
//    i++;
// }

// Напишіть функцію getNumbers(min, max), що приймає 2 параметри -
// мінімальне і максимальне число відповідно.
// Напишіть цикл всередині функції, який виводить у консоль
// всі числа від max до min за спаданням.
// Окрім цього, підрахуйте суму всіх парних чисел в цьому циклі
// і поверніть її з функції.

// function getNumbers(min, max) {
//    if (min > max) {
//       min = max;
//       max = temp;
//    }
//    let sumEven = 0;
//    for (let i = max; i >= min; i--) {
//       console.log(i);

//       if (i % 2 === 0) {
//          sumEven += i;
//       }
//    }
//    return sumEven;
// }
// console.log(getNumbers(10, 25));

// function getExtremeElements(array) {
//    const firstIndex = 0;
//    const lastIndex = array.length - 1;
//    const firstElement = array[firstIndex];
//    const lastElemnt = array[lastIndex];
//    return [firstElement, lastElemnt];
// }

// console.log(getExtremeElements(["apple", "peach", "pear", "banana"]));

// function getNumbers() {
//    const number = Number(prompt("wedit czyslo"));
//    if (number === 10) {
//       return "wirno";
//    } else return "ne";
// }

// console.log(getNumbers(10));
// function numbers() {
//    const min = Math.floor(Math.random() * 60);
//    if (min >= 45) {
//       return `${min} входить в четверту чверть`;
//    } else if (min >= 30) {
//       return `${min} входить в третю  чверть`;
//    } else if (min >= 15) {
//       return `${min} входить в другу  чверть`;
//    } else {
//       return `${min} входить в першу  чверть`;
//    }
// }
// console.log(numbers());
// function season() {
//    const num = Number(prompt("введить значення від 1 до 4!"));
//    switch (num) {
//       case 1:
//          return "zima";

//       case 2:
//          return "wiosna";

//       case 3:
//          return "liato";

//       case 4:
//          return "jesien";
//       default:
//          return "NaN";
//    }
// }
// console.log(season());
// const input = prompt("Введіть кількість хвилин");

// const totalMinutes = Number(input);

// const hours = Math.floor(totalMinutes / 60);
// const minutes = totalMinutes % 60;

// const formattedHours = String(hours).padStart(2, "0");
// const formattedMinutes = String(minutes).padStart(2, "0");
// console.log(`${formattedHours}: ${formattedMinutes}`);
// function checkLogin() {
//    const login = prompt("який у користувача логін");

//    if (login === "Адмін") {
//       const password = prompt("пароль");
//       if (password === "Я головний") {
//          return "Добрий день!";
//       } else {
//          return "Невірний пароль!";
//       }
//    } else {
//       return "Я вас не знаю";
//    }
// }
// console.log(checkLogin());

// let i = 0;

// while (i <= 20) {
//    console.log(i);
//    i++;
// }

// function getNumbers(min, max) {
//    let sum = 0;

//    for (let i = max; i >= min; i--) {
//       console.log(i);
//       if (i % 2 === 0) {
//          sum += i;
//       }
//    }
//    return sum;
// }
// console.log(getNumbers(3, 21));
// console.log(getNumbers(1, 10));

// function min(a, b) {
//    if (typeof a !== "number" || typeof b !== "number") {
//       return "Not a number!";
//    }
//    return a < b ? a : b;
// }
// console.log(min(9, 5));

// function isAdult(age) {
//    if (age >= 18) {
//       return true;
//    }
//    return confirm("Вам менше 18 років. Продовжити?");
// }
// console.log(isAdult(18));

// function fizzBuzz(num) {
//    for (let i = 1; i <= num; i++) {
//       if (i % 3 === 0 && i % 5 === 0) {
//          console.log("fizzbuzz");
//       } else if (i % 3 === 0) {
//          console.log("fizz");
//       } else if (i % 5 === 0) {
//          console.log("buzz");
//       } else {
//          console.log(i);
//       }
//    }
// }
// fizzBuzz(15);
