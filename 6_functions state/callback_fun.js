// Q21.Write a function doLater(cb) that calls cb after a 1 second delay using setTimeout.
function doLater(cb) {
  setTimeout(cb, 1000);
}
doLater(() => console.log("Hello after 1s"));


// Q22.Write a function runWithMessage(cb, msg) that logs msg then calls cb.
function runWithMessage(cb, msg) {
  console.log(msg);
  cb();
}
runWithMessage(() => console.log("Callback called!"), "Starting...");


// Q23.Use Array.forEach with a callback to print each item in an array with its index.
const arr = [10, 20, 30];
arr.forEach((item, i) => console.log(i, item));


// Q24.Write a function processNumbers(arr, cb) that applies cb to each element and returns a new
// array.
function processNumbers(arr, cb) {
  return arr.map(cb);
}
console.log(processNumbers([1,2,3], x => x * 2));


// Q25.Combine everything: use makeMultiplier (Q20) with map to triple every number in [1,2,3,4,5].
function makeMultiplier(factor) {
  return function(n) {
    return n * factor;
  };
}
const triple = makeMultiplier(3);
console.log([1,2,3,4,5].map(triple));