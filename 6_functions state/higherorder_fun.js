// Use Array.map() to convert an array of names to uppercase. e.g. ["alice","bob"] ->
// ["ALICE","BOB"]
// const names = ["alice", "bob"];
// const upperNames = names.map(name => name.toUpperCase());{
// }
// console.log(upperNames);

// Use Array.filter() to get only the even numbers from an array.
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
// const evenNumbers = numbers.filter(num => num % 2 === 0);{
// }
// console.log(evenNumbers);

// Use Array.reduce() to find the sum of all numbers in an array.
// const numbers = [1, 2, 3, 4, 5];
// const sum = numbers.reduce((total, num) => total + num, 0);{
// }
// console.log(sum);

// Use Array.find() to get the first number greater than 10 from an array.
// const numbers = [3, 7, 10, 12, 18, 5];
// let greater = numbers.find(num => num > 10);
// console.log(greater);  

// Use Array.every() to check if all numbers in an array are positive.
// const numbers = [1,2,3,4,5,6,7,8];
// let positive = numbers.every(n => n > 0);
// console.log(positive);

// Use Array.some() to check if at least one string in an array starts with "A".
// let str = ["Apple","banana","orange"];
// let newstr = str.some(s => s.startsWith("A"))
// console.log(newstr);

// Write a function applyTwice(fn, x) that calls fn on x twice. e.g. applyTwice(double, 3) -> 12
// function applyTwice(fn, x) {
//   return fn(fn(x));
// }
// function double(n) {
//   return n * 2;
// }
// console.log(applyTwice(double, 3));

// Q13. Write a HOF applyOperation(a, b, operation) that calls operation(a, b) and returns the result.
// Test it with add, subtract, and multiply functions.
// const applyOperation = (a, b, operation) => operation(a, b);
// const add = (x, y) => x + y;
// const subtract = (x, y) => x - y;
// const multiply = (x, y) => x * y;
// console.log(applyOperation(5, 3, add));      
// console.log(applyOperation(5, 3, subtract)); 
// console.log(applyOperation(5, 3, multiply)); 


// Q14. Write a HOF myMap(arr, fn) that applies fn to each element and returns a new array. (Build
// your own — no .map())
// n myMap([1,2,3], x => x*2) ® [2,4,6]
// const myMap = (arr, fn) => {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     result.push(fn(arr[i]));
//   }
//   return result;
// };
// console.log(myMap([1, 2, 3], x => x * 2)); 


// Q15. Write a HOF myFilter(arr, fn) that returns a new array of elements where fn(element) is true.
// (No .filter())
// n myFilter([1,2,3,4,5], n => n > 3) ® [4,5]
// const myFilter = (arr, fn) => {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (fn(arr[i])) {
//       result.push(arr[i]);
//     }
//   }
//   return result;
// };
// console.log(myFilter([1, 2, 3, 4, 5], n => n > 3));


// Q16. Write a HOF makeAdder(x) that returns a new function which adds x to its argument.
// const add5 = makeAdder(5); console.log(add5(3)); // 8
// const makeAdder = x => y => x + y;
// const add5 = makeAdder(5);
// console.log(add5(3)); 


// Q17. Write a HOF compose(fn1, fn2) that returns a function which applies fn2 first, then fn1.
// n compose(fn1, fn2)(x) means fn1(fn2(x))
// const compose = (fn1, fn2) => x => fn1(fn2(x));
// const double = n => n * 2;
// const square = n => n * n;
// console.log(compose(square, double)(3));
