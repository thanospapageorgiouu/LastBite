// Checks that the browser code gives the same predictions as Python. Run: node model/check.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");
const app = vm.createContext({});
vm.runInContext(read("../models.js") + read("../predict.js"), app);
const cases = JSON.parse(read("check_cases.json"));

let wrong = 0;
for (const [food, state, place, temp, days] of cases.days) {
  if (app.predictDays(food, state, place, temp) !== days) wrong++;
}
let wrongStars = 0;
let compared = 0;
const recipeIds = vm.runInContext("TASTE_MODEL.recipes", app);
for (const [ratings, expected] of cases.stars) {
  const neighbours = app.nearestPeople(ratings);
  recipeIds.forEach((id, i) => {
    const stars = app.predictStars(neighbours, id);
    compared++;
    if (stars === null || expected[i] === null ? stars !== expected[i] : Math.abs(stars - expected[i]) > 1e-9) wrongStars++;
  });
}
// Whatever the training does, leftovers must never get long dates.
const tooLong = cases.days.filter(([, state, place, , days]) => state === "Cooked" && ((place === "fridge" && days > 4) || (place === "cupboard" && days > 0)));
console.log(`expiry: ${cases.days.length - wrong} of ${cases.days.length} predictions match Python`);
console.log(`recipes: ${compared - wrongStars} of ${compared} predictions match Python`);
console.log(`cooked food with too long an estimate: ${tooLong.length}`);
process.exit(wrong || wrongStars || tooLong.length ? 1 : 0);
