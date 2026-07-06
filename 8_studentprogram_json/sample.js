const students = require("./students.json");

let highest = 0;
let topper = "";

for (let i = 0; i < students.length; i++) {
  let total = students[i].math + students[i].science;
  let percentage = total / 2;

  console.log(`${students[i].name} => ${percentage}%`);

  if (percentage > highest) {
    highest = percentage;
    topper = students[i].name;
  }
}

console.log(`Highest Percentage: ${highest}% by ${topper}`);
