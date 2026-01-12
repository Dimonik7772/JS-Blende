// Напишіть функцію checkLogin(array), яка:
// Приймає масив логінів як аргумент.
// Запитує ім'я користувача через prompt.
// Перевіряє, чи є введене ім'я у переданому масиві.
// Якщо ім'я є в масиві – виводить повідомлення через alert: "Welcome, <name>!"
// Якщо ім'я відсутнє – виводить повідомлення: "User not found".

// const logins = ["Peter", "John", "Igor", "Sasha"];
// const checkuser = prompt();
// function checkLogin(array) {
//    if (array.includes(checkuser)) {
//       return alert(`Welcome ${checkuser}`);
//    } else {
//       alert("User not found");
//    }
// }
// checkLogin(logins);
// console.log(checkLogin());

// яка приймає довільну кількість
// аргументів і повертає їхнє середнє значення.
// Додайте перевірку, що аргументи - це числа.

// function caclculateAverage(...args) {
//    let sum = 0;
//    let count = 0;
//    for (const arg of args) {
//       if (typeof arg === "number") {
//          sum += arg;
//          count += 1;
//       }
//    }
//    return sum / count;
// }

// console.log(caclculateAverage(1, 2, 10, 3, 4, 5, 6, 8, 9, 7));

// Напишіть функцію, яка сумуватиме сусідні числа
// і пушитиме їх в новий масив.
// уточнення: складати необхідно перше число з другим, потім друге - з третім,
// третє - з четвертим і так до кінця.
// В результаті функція має повертати масив [33, 45, 39, 17, 25, 27, 29].

// const someArr = [22, 11, 34, 5, 12, 13, 14, 15];
// function someNeibor(arr) {
//    const newArr = [];
//    for (let i = 0; i < arr.length - 1; i++) {
//       newArr.push(arr[i] + arr[i + 1]);
//    }
//    return newArr;
// }
// console.log(someNeibor(someArr));

// Напишіть функцію findSmallestNumber(numbers),
// яка шукає найменше число в масиві.
// Додайте перевірку, що функція отримує саме масив, і
// якщо функція отримує масив - поверніть з функції найменше число,
// в іншому випадку - поверніть 'Sory, it is not an array!'.

// const numbers = [2, 5, 35, 56, 12, 24, 7, 80, 0];
// function findSmallestNumber(numbers) {
//    if (Array.isArray(numbers)) {
//       return Math.min(...numbers);
//    }
//    return "Sory, it is not an array!";
// }
// console.log(findSmallestNumber(numbers));
// const salaries = {
//    Mango: 100,
//    Poly: 160,
//    Ajax: 1470,
// };
// function totalSalaries(obj) {
//    const values = Object.values(salaries);
//    let sum = 0;
//    for (const value of values) {
//       sum += value;
//    }
//    return sum;
// }
// console.log(totalSalaries(salaries));

// const fruits = [
//    { name: "Яблуко", price: 45, quantity: 7 },
//    { name: "Апельсин", price: 60, quantity: 4 },
//    { name: "Банан", price: 125, quantity: 8 },
//    { name: "Груша", price: 350, quantity: 2 },
//    { name: "Виноград", price: 440, quantity: 3 },
//    { name: "Банан", price: 125, quantity: 3 },
// ];
// function calcTotalPrice(fruits, fruitName) {
//    let totalPrice = 0;
//    for (const item of fruits) {
//       if (item.name === fruitName) {
//          totalPrice += item.price * item.quantity;
//       }
//    }
//    return totalPrice;
// }
// console.log(calcTotalPrice(fruits, "Банан"));
