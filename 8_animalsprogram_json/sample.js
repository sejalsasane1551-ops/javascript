const animals = require("./animals.json");
for (let i = 0; i < animals.length; i++) {
  console.log(animals[i].name + " - " + animals[i].type);
}
console.log("\nPets only:");
for (let i = 0; i < animals.length; i++) {
  if (animals[i].type === "Pet") {
    console.log(`${animals[i].name} is a Pet`);
  }
}
