// Q1. Example 1 – Basic try/catch
// Write a program that divides two numbers and catches division errors.

function divide(a, b) {
try {
if (b === 0) throw new Error('Division by zero!');
return a / b;
} catch (e) {
return 'Error: ' + e.message;
}
}
console.log(divide(10, 2));
console.log(divide(10, 0)); 


// Q2. Example 2 – SyntaxError vs ReferenceError
// Demonstrate catching a ReferenceError when using an undeclared variable.

try {
console.log(undeclaredVar); 
} catch (e) {
console.log(e.name);
console.log(e.message); 
}

// Q3. Example 3 – TypeError
// Catch a TypeError when calling a non-function.

try {
let num = 5;
num(); // num is not a function
} catch (e) {
if (e instanceof TypeError) {
console.log('Caught TypeError:', e.message);
}
}
 