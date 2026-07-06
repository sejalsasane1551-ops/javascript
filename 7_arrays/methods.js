// const numbers = [1,2,3,4,5,6,7,8];
// let modifynum = numbers.map(x => x );
// console.log(modifynum);

// const numbers = [1,2,3,4,5,6,7,8];
// let modifynum1 = numbers.filter(x => x % 2 === 0);
// console.log(modifynum1);

// const numbers = [1,2,3,4,5,6,7,8];
// let sum = numbers.reduce((acc, x) => acc + x, 0);
// console.log(sum);

// let students= ["sejal","mansvi"];
// let girls = [...students];
// console.log(...girls); spread

// 1. push()
// let fruits = ["Apple", "Banana"];
// fruits.push("Mango", "Orange");
// console.log(fruits);

// // 2. pop()
// let arr1 = ["Apple", "Banana", "Mango"];
// let removed = arr1.pop();
// console.log(removed);
// console.log(arr1);

// // 3. shift()
// let arr2 = ["Apple", "Banana", "Mango"];
// arr2.shift();
// console.log(arr2);

// // 4. unshift()
// let arr3 = ["Banana", "Mango"];
// arr3.unshift("Apple");
// console.log(arr3);

// // 5. concat()
// let a = [1, 2, 3];
// let b = [4, 5, 6];
// let c = a.concat(b);
// console.log(c);

// // 6. join()
// let names = ["John", "Alice", "Bob"];
// console.log(names.join(", "));

// // 7. slice()
// let nums1 = [10, 20, 30, 40, 50];
// console.log(nums1.slice(1, 4)); // index 1 to 3

// // 8. splice()
// let nums2 = [10, 20, 30, 40, 50];
// nums2.splice(2, 2);
// console.log(nums2);

// // 9. indexOf()
// let fruits2 = ["Apple", "Banana", "Mango"];
// console.log(fruits2.indexOf("Apple"));

// // 10. lastIndexOf()
// let nums3 = [1, 2, 3, 2, 4];
// console.log(nums3.lastIndexOf(2));

// // 11. includes()
// let skills = ["HTML", "CSS", "JavaScript"];
// console.log(skills.includes("JavaScript"));

// // 12. forEach()
// let colors = ["Red", "Green", "Blue"];
// colors.forEach(color => console.log(color));

// // 13. map()
// let numbers = [1, 2, 3, 4];
// let squares = numbers.map(num => num * num);
// console.log(squares);

// // 14. filter()
// let nums4 = [1, 2, 3, 4, 5, 6];
// let even = nums4.filter(num => num % 2 === 0);
// console.log(even);

// // 15. reduce()
// let nums5 = [10, 20, 30];
// let sum = nums5.reduce((total, num) => total + num, 0);
// console.log(sum);

// // 16. find()
// let nums6 = [5, 8, 12, 15];
// console.log(nums6.find(num => num > 10));

// // 17. findIndex()
// let nums7 = [5, 10, -2, 8];
// console.log(nums7.findIndex(num => num < 0));

// // 18. some()
// let marks = [70, 85, 95, 60];
// console.log(marks.some(mark => mark > 90));

// // 19. every()
// let nums8 = [2, 5, 8, 10];
// console.log(nums8.every(num => num > 0));

// // 20. sort()
// let nums9 = [5, 2, 8, 1];
// nums9.sort((a, b) => a - b);
// console.log(nums9);

// // 21. reverse()
// let words = ["One", "Two", "Three"];
// words.reverse();
// console.log(words);

// // 22. flat()
// let nested = [1, 2, [3, 4], [5, 6]];
// console.log(nested.flat());

// // 23. flatMap()
// let words2 = ["Hi", "JS"];
// let chars = words2.flatMap(word => word.split(""));
// console.log(chars);

// // 24. Array.from()
// let str = "Hello";
// console.log(Array.from(str));

// // 25. Array.isArray()
// let data = [1, 2, 3];
// console.log(Array.isArray(data));

// // 26. fill()
// let arr4 = new Array(5).fill(0);
// console.log(arr4);

// // 27. copyWithin()
// let arr5 = [1, 2, 3, 4, 5];
// arr5.copyWithin(0, 3);
// console.log(arr5);

// // 28. entries()
// let fruits3 = ["Apple", "Banana", "Mango"];
// for (let [index, value] of fruits3.entries()) {
//     console.log(index, value);
// }

// // 29. keys()
// let fruits4 = ["Apple", "Banana", "Mango"];
// for (let key of fruits4.keys()) {
//     console.log(key);
// }

// // 30. values()
// let fruits5 = ["Apple", "Banana", "Mango"];
// for (let value of fruits5.values()) {
//     console.log(value);
// }

// // 31. at()
// let nums10 = [10, 20, 30, 40];
// console.log(nums10.at(-1));

// // 32. toString()
// let fruits6 = ["Apple", "Banana", "Mango"];
// console.log(fruits6.toString());

// // 33. toReversed()
// let nums11 = [1, 2, 3, 4];
// let reversed = nums11.toReversed();
// console.log(reversed);
// console.log(nums11); // Original unchanged

// // 34. toSorted()
// let nums12 = [5, 2, 8, 1];
// let sorted = nums12.toSorted((a, b) => a - b);
// console.log(sorted);
// console.log(nums12); // Original unchanged

// // 35. toSpliced()
// let nums13 = [10, 20, 30, 40, 50];
// let newArray = nums13.toSpliced(2, 2);
// console.log(newArray);
// console.log(nums13); // Original unchanged

// // 36. with()
// let fruits7 = ["Apple", "Banana", "Mango"];
// let updated = fruits7.with(1, "Orange");
// console.log(updated);
// console.log(fruits7); // Original unchanged

