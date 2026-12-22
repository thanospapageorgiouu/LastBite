// Runs the two trained models from models.js. model/train.py has the same logic in Python,
// and model/check.js checks that both give the same answers.

// Follow the tree's questions down to a leaf. Python compares 32-bit numbers, hence Math.fround.
function askTree(features) {
  let node = EXPIRY_MODEL.nodes[0];
  while (node.length > 1) {
    const [feature, threshold, yes, no] = node;
    node = EXPIRY_MODEL.nodes[Math.fround(features[feature]) <= threshold ? yes : no];
  }
  return node[0];
}

// Days a product keeps. `food` is a known keyword ("milk") or "any " and a category ("any Dairy").
// The shortest answer over cooler temperatures and the unopened packet wins, so a warmer fridge
// or an opened packet never gives a longer estimate.
function predictDays(food, state, place, fridgeTemp) {
  const warmest = place === "fridge" ? fridgeTemp : EXPIRY_MODEL.coolest;
  const profile = EXPIRY_MODEL.foods[food]; // a number for each place and each state, then one for each pair
  const general = EXPIRY_MODEL.places.length + EXPIRY_MODEL.states.length;
  let shortest = Infinity;
  for (const s of state === "Opened" ? ["Opened", "Unopened"] : [state]) {
    const here = EXPIRY_MODEL.places.indexOf(place) * EXPIRY_MODEL.states.length + EXPIRY_MODEL.states.indexOf(s);
    for (let t = EXPIRY_MODEL.coolest; t <= warmest; t++) {
      const flags = [s === "Opened", s === "Fresh produce", s === "Cooked", place === "freezer", place === "cupboard"].map(Number);
      const temperature = place === "fridge" ? t : EXPIRY_MODEL.neutralTemp;
      shortest = Math.min(shortest, askTree([...profile.slice(0, general), ...flags, temperature, profile[general + here]]));
    }
  }
  return shortest;
}

// The K people whose ratings are closest to `ratings` ({ recipeId: stars }), best match first.
// match = 1 - (average star gap) / 4, over the recipes both have rated. In the data, 0 means not rated.
function nearestPeople(ratings) {
  const mine = TASTE_MODEL.recipes.map((id) => ratings[id] || 0);
  return TASTE_MODEL.people
    .map((person) => {
      let gaps = 0;
      let common = 0;
      person.forEach((stars, i) => {
        if (!stars || !mine[i]) return;
        gaps += Math.abs(stars - mine[i]);
        common++;
      });
      return { person, match: common >= TASTE_MODEL.minCommon ? 1 - gaps / common / 4 : 0 };
    })
    .filter((n) => n.match > 0)
    .sort((a, b) => b.match - a.match)
    .slice(0, TASTE_MODEL.k);
}

// Average of the neighbours' stars, weighted by match. Neighbours who have not rated the recipe do not vote.
function predictStars(neighbours, recipeId) {
  const i = TASTE_MODEL.recipes.indexOf(recipeId);
  const voters = neighbours.filter((n) => n.person[i]);
  if (!voters.length) return null;
  const weight = voters.reduce((sum, n) => sum + n.match, 0);
  return voters.reduce((sum, n) => sum + n.match * n.person[i], 0) / weight;
}
