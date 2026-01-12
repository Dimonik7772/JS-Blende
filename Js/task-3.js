1;
// Дано масив чисел [1, 2, 3, 4, 5]. Створіть новий масив, що містить
// квадрати кожного елементу вхідного масиву.
// Очікуваний результат: [1, 4, 9, 16, 25].

// function squareNumber(array) {
//   return array.map(number => number ** 2);
// }
// squareNumber([1, 2, 3, 4, 5]);
// console.log(squareNumber([1, 2, 3, 4, 5]));

// const numbers1 = [1, 2, 3, 4, 5];
// const squareNumbers = numbers1.map(num => num ** 2);
// console.log(squareNumbers);

2;
// Дано масив об'єктів. Створіть новий масив, що містить всі значення
// з масивів values кожного об'єкту, збережених в одному масиві.
// Очікуваний результат: [1, 2, 3, 4, 5, 6, 7, 8, 9].
// const data = [
//   { id: 1, values: [1, 2, 3] },
//   { id: 2, values: [4, 5, 6] },
//   { id: 3, values: [7, 8, 9] },
// ];
// const fMap = data.flatMap(valu => valu.values);
// console.log(fMap);

3;
// Дано масив об'єктів.
// Перевірте, чи є хоча б один об'єкт з віком менше 20 років.
// Очікуваний результат: true.
// const people = [
//   { name: 'John', age: 27 },
//   { name: 'Jane', age: 31 },
//   { name: 'Bob', age: 19 },
// ];
// const checkingAge = people.some(check => check.age < 20);
// console.log(checkingAge);

4;
// Дано масив чисел [2, 4, 6, 8, 10].
// Перевірте, чи є кожен елемент масиву парним. Очікуваний результат: true.

// const numbers2 = [2, 4, 6, 8, 10];
// const checkNum = numbers2.every(num => num % 2 === 0);
// console.log(checkNum);

5;
// Знайдіть перше непарне число

// const numbers3 = [2, 1, 6, 8, 9, 10, 12];
// const checkNumber = numbers3.find(num => num % 2 !== 0);
// console.log(checkNumber);

6;
// Відсортуйте масив чисел [4, 2, 5, 1, 3]
// у порядку зростання. Очікуваний результат: [1, 2, 3, 4, 5].

// const numbersArray = [4, 2, 5, 1, 3];
// const sortNum = numbersArray.toSorted((a, b) => a - b);
// console.log(sortNum);

7;
// Відсортуйте масив рядків ["banana", "orange", "apple", "pear"]
//  у порядку алфавіту.
// Очікуваний результат: ["apple", "banana", "orange", "pear"].

// const stringArray = ['banana', 'orange', 'apple', 'pear'];
// const sortString = stringArray.toSorted((firstString, secondString) =>
//   firstString.localeCompare(secondString)
// );
// console.log(sortString);

8;
//  Відсортуйте масив об'єктів за віком у порядку зростання.
// Очікуваний результат: [{name: "Bob", age: 19}, {name: "John", age: 27}, {name: "Jane", age: 31}].

// const users = [
//   { name: 'John', age: 27 },
//   { name: 'Jane', age: 31 },
//   { name: 'Bob', age: 19 },
// ];
// const sortUsers = users.toSorted((a, b) => a.age - b.age);
// console.log(sortUsers);

9;
// Дано масив об'єктів.
// Створіть новий масив, що містить тільки об'єкти, в яких
// вік більше 20 років.
// Очікуваний результат: [{name: "John", age: 27}, {name: "Jane", age: 31}]

// const user = [
//   { name: 'John', age: 27 },
//   { name: 'Jane', age: 31 },
//   { name: 'Bob', age: 19 },
// ];
// const filtrUsers = user.filter(adult => adult.age > 20);
// console.log(filtrUsers);

10;
// Дано масив чисел [1, 2, 3, 4, 5].
// Застосуйте метод для обчислення суми елементів масиву.

// const numbers4 = [1, 2, 3, 4, 5];
// const reduceNumbers4 = numbers4.reduce((num, i) => (num += i), 0);
// console.log(reduceNumbers4);

11;
// Розроби клас Calculator, який дозволяє виконувати арифметичні
//  операції над числом за допомогою методів класу, підтримуючи
// ланцюжковий виклик (method chaining).
//
// Вимоги до класу Calculator
// - Метод number(value)
// Встановлює початкове значення для наступних обчислень.
// Повертає сам об'єкт (this) для підтримки ланцюжкових викликів.

// - метод getResult, Повертає поточний результат усіх операцій.
// Не змінює значення, просто повертає його.

// - метод add - Додає value до поточного значення.
// Повертає сам об'єкт (this) для підтримки ланцюжкових викликів.

// - метод subtract - Віднімає value від поточного значення. Повертає this.

// - метод divide - Ділить поточне значення на value, якщо value не дорівнює 0.
// Якщо value === 0, викидає помилку з повідомленням про неможливість ділення.
// Повертає сам об'єкт (this) для підтримки ланцюжкових викликів.

// - метод multiply -Множить поточне значення на value. Повертає this.

// Об'єкт класу може проводити послідовні операції у вигляді ланцюжка

// Приклад використання:

// class Calculator {
//   constructor(value) {
//     this.value = value;
//   }
//   number(num) {
//     this.value = num;
//     return this;
//   }
//   getResult() {
//     return this.value;
//   }
//   add(num) {
//     this.value += num;
//     return this;
//   }
//   subtract(num) {
//     this.value -= num;
//     return this;
//   }
//   multiply(num) {
//     this.value *= num;
//     return this;
//   }
//   divide(num) {
//     this.value /= num;
//     return this;
//   }
// }
// const calc = new Calculator();

// const result = calc
//   .number(10) // Встановлюємо початкове значення 10
//   .add(5) // Додаємо 5 (10 + 5 = 15)
//   .subtract(3) // Віднімаємо 3 (15 - 3 = 12)
//   .multiply(4) // Множимо на 4 (12 * 4 = 48)
//   .divide(2) // Ділимо на 2 (48 / 2 = 24)
//   .getResult(); // Отримуємо результат: 24

// console.log(result); // 24
12;
// Напиши клас Client який створює об'єкт з властивостями login email.
// Оголоси приватні властивості #login #email, доступ до яких зроби
// через геттер та сеттер login email
// class Client {
//   #login;
//   #email;
//   constructor(params) {
//     this.#login = params.login;
//     this.#email = params.email;
//   }
//   get login() {
//     return this.#login;
//   }
//   get email() {
//     return this.#email;
//   }
//   set login(newLogin) {
//     this.#login = newLogin;
//   }
//   set email(newEmail) {
//     this.#email = newEmail;
//   }
// }
// const client = new Client({
//   login: 'ototototo',
//   email: 'Dimonik777@gmail.com',
// });
// client.login = 'Dimonik';
// // client.email = 'lalalaal@gmail.com';
// console.log(client.login);
// console.log(client.email);

//  Наслідування у класах!
// Cтворіть клас `Person`, який містить наступні властивості:
//  - `name` - ім'я людини;
//  - `age`- вік людини;
//  - `gender` - стать людини;
//  - `email`- електронна пошта людини.

// Крім того, клас `Person` має мати метод `getDetails()`,
// який повертає об'єкт з ім'ям, віком, статтю
//та електронною поштою людини.

//
// Потім Створіть клас `Employee`, який розширює клас `Person` і містить наступні властивості:
//  - salary - зарплата співробітника;
//  - department - відділ, в якому працює співробітник.
// Крім того, клас `Employee` має мати метод `getEmployeeDetails()`, який повертає об'єкт з зарплатою співробітника та відділом, в якому він працює.
// class Person {
//   constructor(params) {
//     this.name = params.name;
//     this.age = params.age;
//     this.gender = params.gender;
//     this.email = params.email;
//   }
//   getDetails() {
//     return {
//       name: this.name,
//       age: this.age,
//       gender: this.gender,
//       email: this.email,
//     };
//   }
// }

// class Employee extends Person {
//   constructor(params) {
//     super({
//       name: params.name,
//       age: params.aga,
//       gender: params.gender,
//       email: params.email,
//     });
//     this.salary = params.salary;
//     this.department = params.department;
//   }
//   getEmployeeDetails() {
//     return {
//       salary: this.salary,
//       department: this.department,
//     };
//   }
// }
// const user2 = new Employee({
//   name: 'Dimonik',
//   age: '25',
//   gender: 'men',
//   email: 'Dimonik@gmail.com',
//   salary: '10000$',
//   department: 'CEO',
// });
// console.log(user2.getDetails());
// console.log(user2.getEmployeeDetails());
