// Rewrite the greet function (Q1) as an arrow function.
// const greet = (name) => "Hello, " + name + "!";{
// }
// console.log(greet("sejal"));

// Write an arrow function multiply that multiplies two numbers.
// let a = 5;
// let b = 10;
// const multiply = (a, b) =>{
//     return a * b 
// };
// console.log(multiply(a,b));

// Write an arrow function getLength that returns the length of a string.
// const getLength = str => str.length;{
// }
// console.log(getLength("sejal"));

// Write an arrow function that takes an array of numbers and returns a new array with each
// number doubled.
// const doubleNumbers = (arr) => arr.map(num => num * 2);{
// }
// console.log(doubleNumbers([1, 2, 3, 4, 5]));

// Write an arrow function isPositive that returns true if a number is greater than 0.
// const isPositive = n => n > 0;{
// }
// console.log(isPositive(5));

// Write an arrow function that takes a first name and last name and returns a full name string.
//  const fullName = (first, last) => first + " " + last;{
// }
// console.log(fullName("sejal","sasane"));

// Write a function add(a, b) that returns the sum of two numbers
// let a = 5;
// let b = 10;
// const add = (a, b) =>{
//     return a + b 
// };
// console.log(add(a,b));

// Write an arrow function multiply(a, b) that returns the product (one line).
// const multiply = (a, b) => a * b;
// console.log(multiply(4, 5));

// Write an arrow function celsiusToFahrenheit(c) that converts Celsius to Fahrenheit
// const celsiusToFahrenheit = c => (c * 9/5) + 32;
// console.log(celsiusToFahrenheit(0));   
// console.log(celsiusToFahrenheit(25)); 
// console.log(celsiusToFahrenheit(100)); 

// Q10. Write an arrow function countOccurrences(arr, target) that counts how many times target
// appears in arr using a for loop.
const countOccurrences = (arr, target) => {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      count++;
    }
  }
  return count;
};
console.log(countOccurrences([1,2,3,2,4,2], 2));


// Q11. Write an arrow function getEvenNumbers(arr) that returns a new array of only even numbers
// (use a loop + push, no .filter()).
// const getEvenNumbers = arr => {
//   let evens = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       evens.push(arr[i]);
//     }
//   }
//   return evens;
// };
// console.log(getEvenNumbers([1,2,3,4,5,6])); 


// Q12. Write an arrow function isPalindrome(str) that returns true if the string reads the same
// forwards and backwards.
// const isPalindrome = str => {
//   let reversed = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
//   }
//   return str === reversed;
// };
// console.log(isPalindrome("madam")); 
// console.log(isPalindrome("hello")); 

