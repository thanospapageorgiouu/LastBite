// LastBite: track what is in your fridge and use it before it goes off.
// Everything runs in the browser. Data is kept in localStorage; there is no server.

/* ---------- Reference data ---------- */

const STATES = ["Unopened", "Opened", "Fresh produce", "Cooked"];
const STATE_WORDS = { Unopened: "unopened", Opened: "opened", "Fresh produce": "fresh", Cooked: "cooked" };

const PLACES = ["fridge", "freezer", "cupboard"];

// Foods the expiry model knows by name. Checked in order and the first match wins,
// so "Feta cheese" matches feta, not cheese.
const KNOWN_FOODS = [
  "chicken", "mince", "fish", "salmon", "beef", "pork", "ham", "milk", "yogurt", "feta", "cheese", "egg", "butter",
  "spinach", "lettuce", "salad", "mushroom", "tomato", "pepper", "cucumber", "zucchini", "carrot", "lemon", "potato",
  "onion", "berry", "strawberry", "banana", "apple", "bread", "rice", "pasta",
];
// Known foods outside the Pantry category that people normally keep out of the fridge.
const CUPBOARD_FOODS = ["potato", "onion", "banana"];

// `value` is what using one item before it expires is worth, in euros.
const CATEGORIES = {
  Vegetables: { emoji: "🥬", value: 1.5 },
  Fruit: { emoji: "🍎", value: 1.5 },
  Dairy: { emoji: "🥛", value: 2 },
  "Meat & fish": { emoji: "🍗", value: 4 },
  Pantry: { emoji: "🍚", value: 1 },
  Other: { emoji: "🥫", value: 2 },
};

const KEYWORD_EMOJI = {
  chicken: "🍗", mince: "🥩", fish: "🐟", salmon: "🐟", beef: "🥩", pork: "🥩", ham: "🥓",
  milk: "🥛", yogurt: "🥣", feta: "🧀", cheese: "🧀", egg: "🥚", butter: "🧈",
  spinach: "🥬", lettuce: "🥬", salad: "🥗", mushroom: "🍄", tomato: "🍅", pepper: "🫑",
  cucumber: "🥒", zucchini: "🥒", carrot: "🥕", lemon: "🍋", potato: "🥔", onion: "🧅",
  berry: "🫐", strawberry: "🍓", banana: "🍌", apple: "🍎", bread: "🍞", rice: "🍚", pasta: "🍝",
};

// Name, category, days since it was bought or opened, quantity, state. The model works out the expiry dates.
const DEMO_FOODS = [
  ["Chicken breast", "Meat & fish", 0, "400 g", "Opened"],
  ["Mushrooms", "Vegetables", 4, "250 g", "Fresh produce"],
  ["Spinach", "Vegetables", 1, "1 bag", "Opened"],
  ["Milk", "Dairy", 0, "1 litre", "Opened"],
  ["Feta cheese", "Dairy", 20, "200 g", "Unopened"],
  ["Tomatoes", "Vegetables", 2, "4 pieces", "Fresh produce"],
  ["Eggs", "Dairy", 10, "6 pieces", "Unopened"],
  ["Rice", "Pantry", 90, "500 g", "Unopened"],
];

// `ingredients` are keywords matched against product names. `diets` lists the diets a recipe suits.
const recipes = [
  {
    id: 1,
    name: "Creamy chicken & mushroom pasta",
    emoji: "🍝",
    time: 25,
    ingredients: ["chicken", "mushroom", "milk"],
    extra: ["Pasta", "Garlic"],
    diets: [],
    allergens: ["dairy", "gluten"],
    description: "A comforting one-pan style pasta that uses two ingredients from your priority list.",
    steps: [
      "Cook pasta according to its package instructions.",
      "Cook chicken thoroughly in a pan.",
      "Add mushrooms and cook until softened.",
      "Stir in milk and seasoning, then combine with pasta.",
    ],
  },
  {
    id: 2,
    name: "Spinach and feta omelette",
    emoji: "🍳",
    time: 15,
    ingredients: ["spinach", "feta", "egg"],
    extra: ["Olive oil"],
    diets: ["vegetarian"],
    allergens: ["dairy", "eggs"],
    description: "A quick meal that gives your spinach a delicious second life.",
    steps: [
      "Wash and prepare the spinach.",
      "Wilt spinach in a lightly oiled pan.",
      "Add beaten eggs and cook until set.",
      "Finish with crumbled feta.",
    ],
  },
  {
    id: 3,
    name: "Chicken rice bowl",
    emoji: "🥗",
    time: 30,
    ingredients: ["chicken", "rice", "tomato"],
    extra: ["Lemon", "Herbs"],
    diets: [],
    allergens: [],
    description: "A balanced bowl using the chicken that should be used first.",
    steps: [
      "Cook rice according to the package.",
      "Cook chicken thoroughly in a pan.",
      "Chop tomatoes and prepare herbs.",
      "Serve together with lemon and seasoning.",
    ],
  },
  {
    id: 4,
    name: "Mushroom & spinach toast",
    emoji: "🥪",
    time: 12,
    ingredients: ["mushroom", "spinach", "feta"],
    extra: ["Bread"],
    diets: ["vegetarian"],
    allergens: ["dairy", "gluten"],
    description: "A fast lunch with ingredients already waiting in your fridge.",
    steps: [
      "Slice and sauté mushrooms.",
      "Add spinach until wilted.",
      "Toast bread and top with the vegetables.",
      "Finish with crumbled feta.",
    ],
  },
  {
    id: 5,
    name: "Tomato and feta salad",
    emoji: "🥗",
    time: 10,
    ingredients: ["tomato", "feta"],
    extra: ["Olive oil", "Oregano"],
    diets: ["vegetarian"],
    allergens: ["dairy"],
    description: "A simple fresh option for a busy day.",
    steps: ["Chop tomatoes and feta.", "Combine in a bowl.", "Add olive oil and oregano."],
  },
  {
    id: 6,
    name: "Strapatsada",
    emoji: "🍳",
    time: 15,
    ingredients: ["egg", "tomato", "feta"],
    extra: ["Olive oil", "Oregano"],
    diets: ["vegetarian"],
    allergens: ["dairy", "eggs"],
    description: "Greek scrambled eggs cooked in grated tomato. Ready in one pan.",
    steps: [
      "Grate the tomatoes and cook them in olive oil until most of the liquid is gone.",
      "Pour in the beaten eggs and stir gently over low heat.",
      "Crumble in the feta just before the eggs set.",
      "Finish with oregano and black pepper.",
    ],
  },
  {
    id: 7,
    name: "Greek salad",
    emoji: "🥗",
    time: 10,
    ingredients: ["tomato", "cucumber", "feta", "onion", "pepper"],
    extra: ["Olives", "Olive oil", "Oregano"],
    diets: ["vegetarian"],
    allergens: ["dairy"],
    description: "The classic horiatiki. A good way to use tomatoes and cucumber before they go soft.",
    steps: [
      "Cut the tomatoes and cucumber into chunks.",
      "Slice the onion and pepper thinly.",
      "Add the olives and put the feta on top in one piece.",
      "Dress with olive oil and oregano.",
    ],
  },
  {
    id: 8,
    name: "Spanakorizo",
    emoji: "🍚",
    time: 35,
    ingredients: ["spinach", "rice", "onion"],
    extra: ["Lemon", "Dill", "Olive oil"],
    diets: ["vegetarian", "vegan"],
    allergens: [],
    description: "Spinach rice with lemon and dill. It takes a whole bag of spinach.",
    steps: [
      "Soften the chopped onion in olive oil.",
      "Add the spinach and stir until it wilts.",
      "Stir in the rice and twice its volume of hot water, then simmer for about 20 minutes.",
      "Finish with dill and plenty of lemon juice.",
    ],
  },
  {
    id: 9,
    name: "Chicken souvlaki wrap",
    emoji: "🌯",
    time: 30,
    ingredients: ["chicken", "yogurt", "tomato", "onion"],
    extra: ["Pita bread", "Garlic", "Oregano"],
    diets: [],
    allergens: ["dairy", "gluten"],
    description: "Marinated chicken in warm pita with a quick garlic yogurt sauce.",
    steps: [
      "Cut the chicken into cubes and toss with oregano, salt and a spoon of yogurt.",
      "Cook in a hot pan until cooked through.",
      "Mix the rest of the yogurt with grated garlic.",
      "Fill warm pitas with chicken, sauce, tomato and onion.",
    ],
  },
  {
    id: 10,
    name: "Tzatziki with pita",
    emoji: "🥒",
    time: 10,
    ingredients: ["yogurt", "cucumber"],
    extra: ["Garlic", "Olive oil", "Pita bread"],
    diets: ["vegetarian"],
    allergens: ["dairy", "gluten"],
    description: "A thick yogurt dip that turns half a cucumber into a snack.",
    steps: [
      "Grate the cucumber and squeeze out the water.",
      "Mix it with the yogurt, grated garlic and a little olive oil.",
      "Season with salt and serve with warm pita.",
    ],
  },
  {
    id: 11,
    name: "Zucchini and feta fritters",
    emoji: "🧆",
    time: 30,
    ingredients: ["zucchini", "feta", "egg"],
    extra: ["Flour", "Dill", "Spring onion"],
    diets: ["vegetarian"],
    allergens: ["dairy", "eggs", "gluten"],
    description: "Crisp kolokithokeftedes. Good for zucchini that is starting to soften.",
    steps: [
      "Grate the zucchini, salt it and squeeze out the water after 10 minutes.",
      "Mix with crumbled feta, egg, dill, spring onion and enough flour to bind.",
      "Fry spoonfuls in a little oil until golden on both sides.",
    ],
  },
  {
    id: 12,
    name: "Vegetable fried rice",
    emoji: "🥘",
    time: 20,
    ingredients: ["rice", "egg", "pepper", "carrot"],
    extra: ["Soy sauce", "Spring onion"],
    diets: ["vegetarian"],
    allergens: ["eggs", "gluten"],
    description: "Best made with leftover cooked rice, so it is a good use for yesterday's batch.",
    steps: [
      "Dice the carrot and pepper and stir-fry them in a hot pan.",
      "Push them aside, scramble the eggs, then mix everything together.",
      "Add the cold cooked rice and soy sauce and fry until hot.",
      "Top with spring onion.",
    ],
  },
  {
    id: 13,
    name: "Pasta with fresh tomato sauce",
    emoji: "🍝",
    time: 25,
    ingredients: ["tomato", "onion"],
    extra: ["Pasta", "Garlic", "Olive oil", "Basil"],
    diets: ["vegetarian", "vegan"],
    allergens: ["gluten"],
    description: "Soft tomatoes make the best sauce, so this is the place for them.",
    steps: [
      "Soften the chopped onion and garlic in olive oil.",
      "Add the chopped tomatoes and simmer for 15 minutes.",
      "Cook the pasta and toss it with the sauce.",
      "Finish with basil.",
    ],
  },
  {
    id: 14,
    name: "Banana pancakes",
    emoji: "🥞",
    time: 15,
    ingredients: ["banana", "egg", "milk"],
    extra: ["Flour", "Cinnamon"],
    diets: ["vegetarian"],
    allergens: ["dairy", "eggs", "gluten"],
    description: "Brown bananas are sweeter, so they work better here than fresh ones.",
    steps: [
      "Mash the banana and whisk in the egg and milk.",
      "Stir in the flour and a pinch of cinnamon.",
      "Cook small pancakes in a lightly oiled pan, about a minute per side.",
    ],
  },
  {
    id: 15,
    name: "Yogurt bowl with fruit",
    emoji: "🥣",
    time: 5,
    ingredients: ["yogurt", "banana", "berry"],
    extra: ["Honey", "Walnuts"],
    diets: ["vegetarian"],
    allergens: ["dairy", "nuts"],
    description: "Breakfast in five minutes, and berries rarely last longer than a few days anyway.",
    steps: [
      "Spoon the yogurt into a bowl.",
      "Top with sliced banana and the berries.",
      "Add honey and chopped walnuts.",
    ],
  },
  {
    id: 16,
    name: "Ham and cheese toastie",
    emoji: "🥪",
    time: 10,
    ingredients: ["ham", "cheese", "bread"],
    extra: ["Mustard"],
    diets: [],
    allergens: ["dairy", "gluten"],
    description: "A quick lunch that also uses up bread that is getting dry.",
    steps: [
      "Spread a little mustard on two slices of bread.",
      "Fill with ham and cheese.",
      "Toast in a pan or sandwich press until the cheese melts.",
    ],
  },
  {
    id: 17,
    name: "Baked potatoes with yogurt",
    emoji: "🥔",
    time: 60,
    ingredients: ["potato", "yogurt"],
    extra: ["Olive oil", "Chives"],
    diets: ["vegetarian"],
    allergens: ["dairy"],
    description: "Mostly oven time. A cool yogurt topping instead of sour cream.",
    steps: [
      "Prick the potatoes, rub them with olive oil and salt.",
      "Bake at 200 °C for about 50 minutes, until soft inside.",
      "Split them open and top with yogurt and chopped chives.",
    ],
  },
  {
    id: 18,
    name: "Salmon with lemon rice",
    emoji: "🐟",
    time: 30,
    ingredients: ["salmon", "lemon", "rice"],
    extra: ["Dill", "Olive oil"],
    diets: [],
    allergens: ["fish"],
    description: "Fresh salmon only keeps a day or two, so cook it first.",
    steps: [
      "Cook the rice and stir in lemon zest and juice.",
      "Season the salmon and cook it skin side down for about 4 minutes, then turn it.",
      "Serve on the rice with dill and a squeeze of lemon.",
    ],
  },
  {
    id: 19,
    name: "Briam",
    emoji: "🍆",
    time: 75,
    ingredients: ["zucchini", "potato", "tomato", "onion"],
    extra: ["Olive oil", "Oregano"],
    diets: ["vegetarian", "vegan"],
    allergens: [],
    description: "Greek roast vegetables. It uses up almost anything that is starting to soften.",
    steps: [
      "Slice the zucchini, potatoes and onion, and grate the tomatoes.",
      "Toss everything in a baking tray with olive oil, oregano, salt and a glass of water.",
      "Bake at 200 °C for about an hour, stirring once, until the potatoes are soft.",
    ],
  },
  {
    id: 20,
    name: "Gemista",
    emoji: "🍅",
    time: 90,
    ingredients: ["tomato", "pepper", "rice", "onion"],
    extra: ["Olive oil", "Herbs"],
    diets: ["vegetarian", "vegan"],
    allergens: [],
    description: "Tomatoes and peppers stuffed with rice. Mostly oven time, and even better the next day.",
    steps: [
      "Cut the tops off the tomatoes and peppers and scoop them out. Keep the tomato flesh.",
      "Soften the chopped onion in olive oil, then stir in the rice, herbs and chopped tomato flesh.",
      "Fill the vegetables three quarters full, put the tops back and add a glass of water to the tray.",
      "Bake at 180 °C for about 70 minutes, until the rice is cooked.",
    ],
  },
  {
    id: 21,
    name: "Mushroom and pepper stir-fry",
    emoji: "🥘",
    time: 25,
    ingredients: ["mushroom", "pepper", "carrot", "rice"],
    extra: ["Soy sauce", "Garlic"],
    diets: ["vegetarian", "vegan"],
    allergens: ["gluten"],
    description: "A fast way to use up mushrooms and half a pepper.",
    steps: [
      "Cook the rice according to the package.",
      "Fry the sliced mushrooms in a hot pan until browned.",
      "Add the sliced pepper, carrot and garlic and stir-fry for about 4 minutes.",
      "Stir in the soy sauce and serve over the rice.",
    ],
  },
  {
    id: 22,
    name: "Greek lentil soup",
    emoji: "🍲",
    time: 45,
    ingredients: ["carrot", "onion", "tomato"],
    extra: ["Lentils", "Garlic", "Olive oil", "Vinegar"],
    diets: ["vegetarian", "vegan"],
    allergens: [],
    description: "Fakes, the everyday Greek soup. Good for the last carrot and a soft tomato.",
    steps: [
      "Boil the lentils for 5 minutes and drain them.",
      "Soften the chopped onion, carrot and garlic in olive oil.",
      "Add the lentils, the grated tomato and enough water to cover, then simmer for about 30 minutes.",
      "Season with salt and serve with a little vinegar.",
    ],
  },
  {
    id: 23,
    name: "Tomato bruschetta",
    emoji: "🍞",
    time: 10,
    ingredients: ["tomato", "bread"],
    extra: ["Garlic", "Olive oil", "Basil"],
    diets: ["vegetarian", "vegan"],
    allergens: ["gluten"],
    description: "Ripe tomatoes on toasted bread. It also rescues bread from yesterday.",
    steps: [
      "Chop the tomatoes and mix them with olive oil, basil and salt.",
      "Toast the bread and rub it with a cut garlic clove.",
      "Spoon the tomatoes on top and eat right away.",
    ],
  },
  {
    id: 24,
    name: "Warm oats with fruit",
    emoji: "🥣",
    time: 10,
    ingredients: ["banana", "berry", "apple"],
    extra: ["Oats", "Cinnamon"],
    diets: ["vegetarian", "vegan"],
    allergens: ["gluten"],
    description: "A warm breakfast for soft bananas and berries that won't last.",
    steps: [
      "Simmer the oats in twice their volume of water for about 5 minutes.",
      "Mash in half of the banana to sweeten them.",
      "Top with the rest of the banana, the berries and grated apple, and add cinnamon.",
    ],
  },
];

// Title and subtitle keys for each screen's header (text in i18n.js).
const screenTitles = {
  fridge: ["titleFridge", "subFridge"],
  recipes: ["titleRecipes", "subRecipes"],
  list: ["titleList", "subList"],
  add: ["titleAdd", "subAdd"],
  profile: ["titleProfile", "subProfile"],
};

/* ---------- Language ---------- */

// Stored values (categories, states, places, recipe keywords) stay in English; only what is shown is translated.
const CATEGORY_KEYS = { Vegetables: "catVegetables", Fruit: "catFruit", Dairy: "catDairy", "Meat & fish": "catMeat", Pantry: "catPantry", Other: "catOther" };
const STATE_KEYS = { Unopened: "stateUnopened", Opened: "stateOpened", "Fresh produce": "stateFresh", Cooked: "stateCooked" };
const PLACE_KEYS = { fridge: "placeFridge", freezer: "placeFreezer", cupboard: "placeCupboard" };
const DIET_KEYS = { vegetarian: "dietVegetarian", vegan: "dietVegan" };
const ALLERGEN_KEYS = { dairy: "allergyDairy", eggs: "allergyEggs", gluten: "allergyGluten", nuts: "allergyNuts", fish: "allergyFish" };

const browserLang = () => ((navigator.languages || [navigator.language]).some((l) => /^el\b/i.test(l)) ? "el" : "en");
let lang = "en";
let dateFormat, euros, oneDecimal;

function setLanguage(code) {
  lang = code === "el" ? "el" : "en";
  const locale = lang === "el" ? "el-GR" : "en-GB";
  dateFormat = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short" });
  oneDecimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  euros = new Intl.NumberFormat(lang === "el" ? "el-GR" : "en-IE", { style: "currency", currency: "EUR" });
}

function t(key, ...args) {
  const value = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
  return typeof value === "function" ? value(...args) : value;
}

const categoryLabel = (c) => t(CATEGORY_KEYS[c] || "catOther");
const stateLabel = (s) => t(STATE_KEYS[s] || "stateFresh");
const placeLabel = (p) => t(PLACE_KEYS[p]);
const keywordLabel = (k) => (lang === "el" ? KEYWORD_LABELS_EL[k] || k : k);
const extraLabel = (x) => (lang === "el" ? EXTRA_LABELS_EL[x] || x : x);
const recipeText = (r) => (lang === "el" && RECIPES_EL[r.id]) || r;

/* ---------- Dates (always local, never UTC) ---------- */

function isoDate(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function parseDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}
const today = () => isoDate(new Date());
const thisMonth = () => today().slice(0, 7);
function addDays(iso, n) {
  const date = parseDate(iso);
  date.setDate(date.getDate() + n);
  return isoDate(date);
}
// Rounding absorbs the hour lost or gained when daylight saving time changes.
const daysBetween = (from, to) => Math.round((parseDate(to) - parseDate(from)) / 86400000);
const daysLeft = (f) => daysBetween(today(), f.expires);

// The year shows only when it isn't this one.
function formatDate(iso) {
  const year = iso.slice(0, 4);
  return dateFormat.format(parseDate(iso)) + (year === today().slice(0, 4) ? "" : ` ${year}`);
}
// Form fields show dates as dd/mm/yyyy in both languages.
const numericDate = (iso) => iso.split("-").reverse().join("/");
function relativeDays(n) {
  if (n === 0) return t("relToday");
  if (n === 1) return t("relTomorrow");
  if (n === -1) return t("relYesterday");
  return n > 0 ? t("relIn", n) : t("relAgo", -n);
}

/* ---------- Saving ---------- */

// Storage can be blocked (private mode, strict settings). The app then keeps working in memory.
const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem("lastbite." + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem("lastbite." + key, JSON.stringify(value));
      return true;
    } catch {
      return false; // not saved, but the app carries on
    }
  },
};

const DEFAULT_PROFILE = { name: "", skippedName: false, diet: "none", allergies: [], lang: "", fridgeTemp: 4 };
const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);

const usualPlace = (category) => (category === "Pantry" ? "cupboard" : "fridge");

function seedFoods() {
  return DEMO_FOODS.map(([english, category, age, quantity, state], i) => {
    const name = lang === "el" ? DEMO_FOODS_EL[i][0] : english;
    const product = { name, category, state, place: usualPlace(category) };
    const added = addDays(today(), -age);
    return {
      id: i + 1,
      ...product,
      emoji: emojiFor(name, category),
      added,
      expires: estimate(product, added).expires,
      quantity: lang === "el" ? DEMO_FOODS_EL[i][1] : quantity,
      overridden: false,
      left: 1,
    };
  });
}

function loadFoods() {
  const saved = store.get("foods", null);
  if (!Array.isArray(saved)) return seedFoods();
  return cleanFoods(saved);
}

// Keep only well-formed products. Older saves have no `left` (the whole product is there) and no `place`.
function cleanFoods(items) {
  return items
    .filter((f) => f && Number.isFinite(f.id) && typeof f.name === "string" && isDate(f.expires) && isDate(f.added))
    .map((f) => ({ ...f, place: PLACES.includes(f.place) ? f.place : usualPlace(f.category), emoji: typeof f.emoji === "string" ? f.emoji : "", quantity: typeof f.quantity === "string" ? f.quantity : "", madeOf: Array.isArray(f.madeOf) ? f.madeOf.filter((x) => typeof x === "string") : undefined, left: Number.isFinite(f.left) && f.left > 0 && f.left <= 1 ? f.left : 1 }));
}

const cleanList = (items) =>
  (Array.isArray(items) ? items : []).filter((item) => item && Number.isFinite(item.id) && typeof item.name === "string");

function cleanProfile(p) {
  const merged = { ...DEFAULT_PROFILE, theme: "auto", ...(p && typeof p === "object" ? p : {}) };
  return {
    name: typeof merged.name === "string" ? merged.name.slice(0, 40) : "",
    skippedName: Boolean(merged.skippedName),
    diet: ["none", "vegetarian", "vegan"].includes(merged.diet) ? merged.diet : "none",
    allergies: Array.isArray(merged.allergies) ? merged.allergies.filter((a) => a in ALLERGEN_KEYS) : [],
    lang: ["en", "el"].includes(merged.lang) ? merged.lang : "",
    theme: ["auto", "light", "dark"].includes(merged.theme) ? merged.theme : "auto",
    fridgeTemp: Number.isInteger(merged.fridgeTemp) && merged.fridgeTemp >= 1 && merged.fridgeTemp <= 10 ? merged.fridgeTemp : DEFAULT_PROFILE.fridgeTemp,
  };
}

// Recipes the user writes. Their ingredients are free text, matched like keywords (see ingredientMatches).
function cleanRecipes(items) {
  const lines = (x) => (Array.isArray(x) ? x.filter((v) => typeof v === "string" && v.trim()) : []);
  return (Array.isArray(items) ? items : [])
    .filter((r) => r && typeof r.name === "string" && Number.isFinite(r.id))
    .map((r) => ({
      id: r.id,
      own: true,
      name: r.name,
      emoji: typeof r.emoji === "string" ? r.emoji : "🍲",
      time: Number.isFinite(r.time) ? r.time : 20,
      ingredients: lines(r.ingredients),
      extra: lines(r.extra),
      steps: lines(r.steps),
      diets: lines(r.diets).filter((d) => d in DIET_KEYS),
      allergens: lines(r.allergens).filter((a) => a in ALLERGEN_KEYS),
      description: "",
    }));
}

// Star ratings by recipe id, from 1 to 5.
const cleanRatings = (x) =>
  Object.fromEntries(Object.entries(x && typeof x === "object" ? x : {}).filter(([id, n]) => Number(id) && [1, 2, 3, 4, 5].includes(n)));

// Answers to "Was it still good?": how a product was kept, for how many days, and whether it was still good.
const cleanFeedback = (items) =>
  (Array.isArray(items) ? items : []).filter(
    (x) =>
      x && typeof x.name === "string" && Object.hasOwn(EXPIRY_MODEL.foods, x.food) && Object.hasOwn(CATEGORIES, x.category) && STATES.includes(x.state) &&
      PLACES.includes(x.place) && [x.fridgeTemp, x.days, x.predicted].every(Number.isInteger) && typeof x.good === "boolean",
  );

function freshStats() {
  return { month: thisMonth(), saved: 0 };
}

function loadStats() {
  const saved = store.get("stats", null);
  return saved && saved.month === thisMonth() && Number.isFinite(saved.saved) ? saved : freshStats();
}

/* ---------- Matching and estimates ---------- */

const byId = (id) => document.getElementById(id);

function singular(word) {
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (/(oes|ches|shes|sses|xes)$/.test(word)) return word.slice(0, -2);
  if (word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}
// Lowercase, without accents, and with Greek final sigma made regular, so "Ντομάτες" and "ντοματες" are the same word.
const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ς/g, "σ");
const wordsOf = (text) => normalize(text).split(/[^\p{L}]+/u).filter(Boolean).map(singular);
const GREEK_WORDS = Object.fromEntries(Object.entries(GREEK_KEYWORDS).map(([k, words]) => [k, words.map(normalize)]));

// Words that turn a food into something else: coconut milk is not milk, and rice vinegar is not rice.
const NOT_THE_FOOD = Object.fromEntries(
  Object.entries({
    milk: "coconut almond oat soy soya rice condensed evaporated chocolate καρύδας αμυγδάλου βρώμης σόγιας ρυζιού εβαπορέ ζαχαρούχο",
    butter: "peanut almond cashew nut cocoa bean κακάο",
    chicken: "stock broth soup ζωμός σούπα",
    beef: "stock broth ζωμός",
    fish: "sauce stock σάλτσα ζωμός",
    egg: "noodle chocolate σοκολατένια",
    cheese: "cake cracker",
    tomato: "sauce paste puree ketchup soup juice σάλτσα πελτές πελτέ χυμός σούπα",
    mushroom: "soup σούπα",
    pepper: "black white ground cayenne",
    onion: "powder ring soup",
    potato: "chip crisp starch τσιπς",
    lemon: "juice χυμός",
    apple: "juice cider vinegar sauce jam χυμός ξίδι μαρμελάδα",
    banana: "bread chip yogurt ψωμί τσιπς",
    berry: "jam juice yogurt μαρμελάδα χυμός",
    strawberry: "jam juice yogurt μαρμελάδα χυμός",
    bread: "crumb",
    rice: "vinegar milk cake cracker noodle paper flour ξίδι γάλα αλεύρι",
    pasta: "sauce σάλτσα",
  }).map(([food, words]) => [food, wordsOf(words)]),
);

// Whole-word match that ignores case and plural endings: "Chicken breast" and "chicken thighs" match "chicken".
// Greek names match through their listed singular and plural forms: "Στήθος κοτόπουλο" matches "chicken".
function matches(productName, keyword) {
  const words = wordsOf(productName);
  if ((NOT_THE_FOOD[keyword] || []).some((w) => words.includes(w))) return false;
  return words.includes(singular(keyword)) || (GREEK_WORDS[keyword] || []).some((w) => words.includes(w));
}

const knownFood = (name) => KNOWN_FOODS.find((k) => matches(name, k)) || null;

const LEFTOVER_WORDS = wordsOf("leftover περίσσευμα περισσεύματα");
const COOKED_WORDS = wordsOf("cooked boiled μαγειρεμένο μαγειρεμένος μαγειρεμένη μαγειρεμένα μαγειρεμένες μαγειρεμένοι βραστό βραστός βραστή βραστά βραστές βραστοί");
// Whether a name describes cooked food. "Cooked ham" doesn't count, as that is what sealed packs say.
function soundsCooked(name) {
  const words = wordsOf(name);
  return LEFTOVER_WORDS.some((w) => words.includes(w)) || (COOKED_WORDS.some((w) => words.includes(w)) && knownFood(name) !== "ham");
}

// The food an estimate is based on. Cooked rice goes off before any other leftovers, so a cooked dish with rice counts as rice.
// Leftovers of a recipe carry its ingredients in `madeOf`, because a name like Spanakorizo doesn't mention the rice.
const basisFood = ({ name, state, madeOf = [] }) =>
  state === "Cooked" && [name, ...madeOf].some((x) => matches(x, "rice")) ? "rice" : knownFood(name);
// The name the model uses: a known food, or "any " and the category.
const modelFood = (product) => basisFood(product) || `any ${product.category}`;
const feedbackName = (name) => knownFood(name) || wordsOf(name).join(" ");

// If the same food, kept the same way, went off on the user after some days, the days it kept before that.
// A later answer that it was still good after as long cancels this. Answers never make an estimate longer.
function learnedLimit({ name, state, place }) {
  const same = feedback.filter((x) => x.name === feedbackName(name) && x.state === state && x.place === place);
  const last = same.findLastIndex((x) => !x.good && x.days > 0);
  if (last === -1 || same.slice(last + 1).some((x) => x.good && x.days >= same[last].days)) return Infinity;
  return same[last].days - 1;
}

function estimate(product, from) {
  const { category, state, place } = product;
  const predicted = predictDays(modelFood(product), state, place, profile.fridgeTemp);
  const limit = learnedLimit(product);
  const days = Math.min(predicted, limit);
  return { expires: addDays(from, days), days, key: basisFood(product), category, state, place, learned: limit < predicted };
}

// What the estimate was based on, e.g. "opened milk" or "γάλα (ανοιγμένο)".
function basisText(est) {
  const state = lang === "el" ? stateLabel(est.state).toLowerCase() : STATE_WORDS[est.state];
  let food;
  if (est.key) food = t("basisKeyword", state, keywordLabel(est.key));
  else if (est.category === "Other") food = t("basisUnknown", state);
  else food = t("basisCategory", state, categoryLabel(est.category).toLowerCase());
  const learned = est.learned ? `, ${t("basisLearned", est.days + 1)}` : "";
  return `${food}, ${est.place === "fridge" ? t("inFridgeAt", profile.fridgeTemp) : t(est.place === "freezer" ? "inFreezer" : "inCupboard")}${learned}`;
}

// The category a keyword belongs to, so "Chicken" files itself under Meat & fish.
const KEYWORD_CATEGORY = {
  "Meat & fish": ["chicken", "mince", "fish", "salmon", "beef", "pork", "ham"],
  Dairy: ["milk", "yogurt", "feta", "cheese", "egg", "butter"],
  Vegetables: ["spinach", "lettuce", "salad", "mushroom", "tomato", "pepper", "cucumber", "zucchini", "carrot", "potato", "onion"],
  Fruit: ["lemon", "berry", "strawberry", "banana", "apple"],
  Pantry: ["bread", "rice", "pasta"],
};
function guessCategory(name) {
  const key = knownFood(name);
  return Object.keys(KEYWORD_CATEGORY).find((c) => KEYWORD_CATEGORY[c].includes(key)) || null;
}
const guessPlace = (name, category) => (CUPBOARD_FOODS.includes(knownFood(name)) ? "cupboard" : usualPlace(category));
// Rice lives in the cupboard, but cooked rice does not.
const placeFor = (state, place) => (state === "Cooked" && place === "cupboard" ? "fridge" : place);

function emojiFor(name, category) {
  return KEYWORD_EMOJI[knownFood(name)] || CATEGORIES[category].emoji;
}

// Leftovers of a recipe are worth nothing more: their ingredients were counted when they were cooked.
const valueOf = (f) => (f.madeOf ? 0 : (CATEGORIES[f.category] || CATEGORIES.Other).value);
const starNumber = (n) => oneDecimal.format(n);
const money = (n) => euros.format(n);
const isExpired = (f) => daysLeft(f) < 0;
const isUrgent = (f) => !isExpired(f) && daysLeft(f) <= 2;
const needsAlert = (f) => daysLeft(f) <= 1;
const KNOWN_KEYWORDS = Object.keys(GREEK_KEYWORDS);

// An ingredient is a keyword ("chicken") or, in the user's own recipes, free text ("chicken thighs", "tahini").
// Free text containing a known keyword matches like that keyword; otherwise every typed word must be in the product name.
function ingredientMatches(productName, ingredient) {
  const key = KNOWN_KEYWORDS.includes(ingredient) ? ingredient : KNOWN_KEYWORDS.find((k) => matches(ingredient, k));
  if (key) return matches(productName, key);
  const want = wordsOf(ingredient);
  const have = wordsOf(productName);
  return want.length > 0 && want.every((w) => have.includes(w));
}
// Expired food never counts as an ingredient, so no recipe suggests using it. Neither does a finished dish:
// leftover chicken pasta is not chicken.
const isIngredient = (f, ingredient) => !isExpired(f) && !f.madeOf && ingredientMatches(f.name, ingredient);
const hasIngredient = (ingredient) => foods.some((f) => isIngredient(f, ingredient));
const hasUrgentIngredient = (ingredient) => foods.some((f) => isIngredient(f, ingredient) && isUrgent(f));
const ingredientLabel = (r, ingredient) => (r.own ? ingredient : capitalize(keywordLabel(ingredient)));
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// A recipe clashes with the profile if it does not suit the diet or contains a chosen allergen.
function allowed(r) {
  if (profile.diet !== "none" && !r.diets.includes(profile.diet)) return false;
  return !r.allergens.some((a) => profile.allergies.includes(a));
}

// Ingredients you have score 2 points, priority ones (2 days or fewer left) score 4.
function scoreRecipe(r) {
  return r.ingredients.reduce((sum, keyword) => {
    if (hasUrgentIngredient(keyword)) return sum + 4;
    return sum + (hasIngredient(keyword) ? 2 : 0);
  }, 0);
}

// How much the user should like each recipe, in stars: their own rating, or the k-NN prediction.
// Null until they have rated enough recipes to be compared with other people.
const canRate = (r) => !r.own && allowed(r);
const ratingsNeeded = () => Math.max(0, TASTE_MODEL.minCommon - TASTE_MODEL.recipes.filter((id) => ratings[id]).length);
// A strict diet can leave too few recipes to rate, so then the app doesn't ask.
const askForRatings = () => ratingsNeeded() > 0 && recipes.filter((r) => canRate(r) && !ratings[r.id]).length >= ratingsNeeded();
function tastePredictor() {
  if (ratingsNeeded()) return () => null;
  const neighbours = nearestPeople(ratings);
  return (r) => ratings[r.id] || predictStars(neighbours, r.id);
}

// Two stars above or below a neutral 3 weigh as much as one priority ingredient.
function rankedRecipes() {
  const taste = tastePredictor();
  return allRecipes()
    .filter(allowed)
    .map((r) => ({ r, score: scoreRecipe(r) + 2 * ((taste(r) ?? 3) - 3) }))
    .sort((a, b) => b.score - a.score || a.r.time - b.r.time)
    .map((x) => x.r);
}

// One short line about taste for a recipe: the user's rating, a prediction, or nothing.
function tasteText(r) {
  if (ratings[r.id]) return t("yourRating", ratings[r.id]);
  const stars = tastePredictor()(r);
  return stars ? t("similarTastes", starNumber(stars)) : "";
}

function missingFor(r) {
  return r.ingredients.filter((k) => !hasIngredient(k)).map((k) => ingredientLabel(r, k)).concat(r.extra.map(extraLabel));
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

/* ---------- State ---------- */

let profile, feedback, foods, list, stats, userRecipes, ratings;
let lastId = 0;
// Changes with every save, so a tab can tell when another one has saved. Null if nothing has been saved yet.
let stamp;

function loadSaved() {
  // Profile and feedback first: the demo products are estimated from them on the first visit.
  profile = cleanProfile(store.get("profile", {}));
  if (!profile.lang) profile.lang = browserLang();
  setLanguage(profile.lang);
  feedback = cleanFeedback(store.get("feedback", []));
  foods = loadFoods();
  list = cleanList(store.get("list", []));
  stats = loadStats();
  userRecipes = cleanRecipes(store.get("recipes", []));
  ratings = cleanRatings(store.get("ratings", {}));
  stamp = store.get("stamp", null);
  lastId = Math.max(lastId, ...foods.map((f) => f.id), ...list.map((i) => i.id), ...userRecipes.map((r) => r.id));
}
loadSaved();

const allRecipes = () => recipes.concat(userRecipes);
const findRecipe = (id) => allRecipes().find((x) => x.id === id);

function saveAll() {
  store.set("foods", foods);
  store.set("profile", profile);
  store.set("list", list);
  store.set("stats", stats);
  store.set("ratings", ratings);
  store.set("feedback", feedback);
  store.set("recipes", userRecipes.map(({ own, description, ...r }) => r));
  // Last, so other tabs find everything else in place.
  const next = `${Date.now()}-${Math.random()}`;
  if (store.set("stamp", next)) stamp = next;
}

function newId() {
  lastId = Math.max(lastId + 1, Date.now());
  return lastId;
}

/* ---------- Templates ---------- */

function daysLabel(f) {
  const n = daysLeft(f);
  if (n < 0) return t("badgeExpired");
  if (n === 0) return t("badgeToday");
  return t("badgeDays", n);
}

const STATE_ICONS = { Unopened: "unopened", Opened: "opened", "Fresh produce": "fresh", Cooked: "cooked" };
const fraction = (x) => ({ 0.25: "¼", 0.5: "½", 0.75: "¾" })[x] || `${Math.round(x * 100)}%`;
function quantityLabel(f) {
  if (f.quantity && f.quantity !== "Not specified") return f.quantity;
  if (f.madeOf) return t("leftovers");
  return f.quantity ? t("notSpecified") : categoryLabel(f.category);
}
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

function foodCard(f, withActions = false) {
  const name = escapeHtml(f.name);
  const n = daysLeft(f);
  const actions = withActions
    ? `<div class="card-actions">
        <button type="button" data-edit="${f.id}" aria-label="${t("editAria", name)}" title="${t("edit")}">${icon("edit")}</button>
        <button type="button" data-used="${f.id}" aria-label="${t("usedAria", name)}" title="${t("used")}">${icon("used")}</button>
        <button type="button" data-remove="${f.id}" aria-label="${t("removeAria", name)}" title="${t("remove")}">${icon("remove")}</button>
      </div>`
    : "";
  return `
    <div class="food-card">
      <div class="food-emoji" aria-hidden="true">${escapeHtml(f.emoji || emojiFor(f.name, f.category))}</div>
      <div class="food-info">
        <strong>${name}</strong>
        <small>${escapeHtml(quantityLabel(f))} · ${f.left < 1 ? `<span class="left">${t("leftLabel", fraction(f.left))}</span> · ` : ""}<span class="state">${icon(STATE_ICONS[f.state] || "fresh")}${escapeHtml(stateLabel(f.state))}</span>${f.place === "fridge" ? "" : ` · ${placeLabel(f.place)}`}</small>
      </div>
      <span class="days ${isUrgent(f) ? "urgent" : ""} ${n < 0 ? "expired" : ""}" title="${t("expiresOn", formatDate(f.expires))}">${daysLabel(f)}</span>
      ${actions}
    </div>`;
}

function recipeCard(r) {
  const available = r.ingredients.filter(hasIngredient).length;
  const urgent = r.ingredients.filter(hasUrgentIngredient).length;
  const taste = tasteText(r);
  const match = urgent ? t("usesPriority", urgent) : t("matchPercent", Math.round((available / r.ingredients.length) * 100));
  return `
    <article class="recipe-card">
      <div class="recipe-heading">
        <div class="recipe-art" aria-hidden="true">${escapeHtml(r.emoji)}</div>
        <div>
          <h3>${escapeHtml(recipeText(r).name)}${r.own ? ` <span class="own-tag">${t("ownTag")}</span>` : ""}</h3>
          <p>${t("recipeMeta", r.time, available, r.ingredients.length)}</p>
          ${taste ? `<p class="taste">${taste}</p>` : ""}
        </div>
      </div>
      <div class="recipe-footer">
        <span class="match ${urgent ? "priority" : ""}">${match}</span>
        <button class="text-link" data-recipe="${r.id}">${t("viewRecipe")}</button>
      </div>
    </article>`;
}

function hiddenNote(el) {
  const hidden = allRecipes().filter((r) => !allowed(r)).length;
  el.hidden = hidden === 0;
  el.innerHTML = hidden
    ? `${t("hiddenNote", hidden)} <button class="text-link" data-screen="profile">${t("change")}</button>`
    : "";
}

/* ---------- Rendering ---------- */

function greeting() {
  const hour = new Date().getHours();
  const hello = t(hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening");
  return profile.name ? `${hello}, ${vocative(profile.name)}` : hello;
}

// Greek greetings use the vocative case for names: Δημήτρης becomes Δημήτρη, Ανδρέας becomes Ανδρέα.
function vocative(name) {
  if (lang !== "el" || !/[\u0370-\u03ff\u1f00-\u1fff]/.test(name)) return name;
  return name.replace(/(ης|ας)$/u, (end) => end.charAt(0));
}

function renderHeader() {
  let title, subtitle;
  if (currentScreen === "home") [title, subtitle] = [greeting(), t("subHome")];
  else if (currentScreen === "add" && editingId !== null) [title, subtitle] = [t("titleEdit"), t("subEdit")];
  else [title, subtitle] = screenTitles[currentScreen].map((key) => t(key));
  byId("page-title").textContent = title;
  byId("page-subtitle").textContent = subtitle;
  byId("avatar").textContent = profile.name ? profile.name.charAt(0).toUpperCase() : "?";
  byId("add-heading").textContent = editingId !== null ? t("titleEdit") : t("addHeading");
  byId("add-submit").textContent = editingId !== null ? t("saveChanges") : t("addSubmit");
}

function renderAlerts() {
  const alerts = foods.filter(needsAlert).sort((a, b) => daysLeft(a) - daysLeft(b));
  const banner = byId("alert-banner");
  banner.hidden = alerts.length === 0;
  banner.innerHTML = alerts.length
    ? `<strong>${t("checkNow")}</strong>
       <ul>${alerts
         .map((f) => {
           const n = daysLeft(f);
           const when = t(n < 0 ? "alertExpired" : n === 0 ? "alertToday" : "alertTomorrow");
           return `<li><span>${escapeHtml(f.name)}</span> ${when}</li>`;
         })
         .join("")}</ul>
       <button class="text-link" data-screen="fridge">${t("openFridge")}</button>`
    : "";
  document.querySelectorAll("[data-alert-count]").forEach((badge) => {
    badge.hidden = alerts.length === 0;
    badge.innerHTML = `${alerts.length}<span class="sr-only">${t("needAttention")}</span>`;
  });
}

// Recipes to rate first: as different from each other as possible, so three ratings say a lot about taste.
const STARTER_RECIPES = [1, 7, 14, 18, 19, 23, 16, 24, 22, 2, 15, 13, 9, 20, 5, 12, 17, 8, 6, 21, 10, 3, 11, 4];
let starterOffset = 0;

function renderStarter() {
  byId("starter-card").hidden = !askForRatings();
  if (!askForRatings()) return;
  const unrated = STARTER_RECIPES.map(findRecipe).filter((r) => canRate(r) && !ratings[r.id]);
  const shown = unrated.slice(starterOffset, starterOffset + 3);
  if (!shown.length) {
    starterOffset = 0;
    return renderStarter();
  }
  byId("starter-progress").textContent = t("tasteStart", ratingsNeeded());
  byId("starter-more").hidden = unrated.length <= 3;
  byId("starter-list").innerHTML = shown
    .map(
      (r) => `<li>
        <button type="button" class="text-link" data-recipe="${r.id}"><span aria-hidden="true">${r.emoji}</span> ${escapeHtml(recipeText(r).name)}</button>
        ${starButtons(r)}
      </li>`,
    )
    .join("");
}

function moreStarters() {
  starterOffset += 3;
  renderStarter();
}

function renderHome() {
  if (stats.month !== thisMonth()) stats = freshStats();
  byId("name-form").hidden = Boolean(profile.name || profile.skippedName);
  byId("total-count").textContent = foods.length;
  byId("urgent-count").textContent = foods.filter(isUrgent).length;
  byId("saved-amount").textContent = money(stats.saved);
  const priority = foods.filter((f) => !isExpired(f)).sort((a, b) => daysLeft(a) - daysLeft(b)).slice(0, 4);
  byId("priority-list").innerHTML = priority.length
    ? priority.map((f) => foodCard(f)).join("")
    : `<div class="empty">${t(foods.length ? "allExpired" : "emptyFridge")}</div>`;
  renderStarter();
  const picked = rankedRecipes().slice(0, 3);
  byId("home-recipes").innerHTML =
    picked.map(recipeCard).join("") || `<div class="empty">${t("noPreferredRecipes")}</div>`;
  hiddenNote(byId("home-hidden"));
}

function renderInventory() {
  const query = normalize(byId("food-search").value.trim());
  const filter = byId("food-filter").value;
  const inFilter = { all: () => true, urgent: isUrgent, fresh: (f) => daysLeft(f) > 2, expired: isExpired }[filter];
  const shown = foods
    .filter((f) => normalize(f.name).includes(query) && inFilter(f))
    .sort((a, b) => daysLeft(a) - daysLeft(b));
  byId("inventory-list").innerHTML = shown.length
    ? shown.map((f) => foodCard(f, true)).join("")
    : `<div class="empty">${t("noProductsMatch")}</div>`;
}

function renderRecipes() {
  const filter = byId("recipe-filter").value;
  let shown = rankedRecipes();
  if (filter === "quick") shown = shown.filter((r) => r.time <= 25);
  if (filter === "urgent") shown = shown.filter((r) => r.ingredients.some(hasUrgentIngredient));
  byId("recipe-list").innerHTML =
    shown.map(recipeCard).join("") || `<div class="empty">${t("noRecipesFilter")}</div>`;
  byId("taste-note").hidden = ratingsNeeded() > 0 && !askForRatings();
  byId("taste-note").textContent = ratingsNeeded() ? t("tasteStart", ratingsNeeded()) : t("tasteOn", TASTE_MODEL.people.length);
  hiddenNote(byId("recipes-hidden"));
}

function renderList() {
  byId("shopping-list").innerHTML = list.length
    ? list
        .map(
          (item) => `
      <li class="list-item ${item.done ? "done" : ""}">
        <label><input type="checkbox" data-toggle="${item.id}" ${item.done ? "checked" : ""} /> <span>${escapeHtml(item.name)}</span></label>
      </li>`,
        )
        .join("")
    : `<li class="empty">${t("emptyList")}</li>`;
  byId("clear-list").disabled = list.length === 0;
}

function renderAll() {
  renderInstall();
  renderHeader();
  renderAlerts();
  renderHome();
  renderInventory();
  renderRecipes();
  renderList();
  byId("feedback-count").textContent = t("feedbackCount", feedback.length);
  byId("export-feedback").disabled = feedback.length === 0;
}

// Save after every change, then redraw. Redrawing replaces the buttons, so focus moves to `focusSelector` if it got lost.
function update(focusSelector) {
  saveAll();
  renderAll();
  const lost = !document.activeElement || document.activeElement === document.body;
  const target = focusSelector && document.querySelector(focusSelector);
  if (lost && target && target.offsetParent !== null) target.focus();
}

// After a product leaves the list, focus the same button on the next product (or the previous one).
function neighbourAction(id, action) {
  const buttons = [...document.querySelectorAll(`#inventory-list [data-${action}]`)];
  const i = buttons.findIndex((b) => Number(b.dataset[action]) === id);
  const next = buttons[i + 1] || buttons[i - 1];
  return next ? `#inventory-list [data-${action}="${next.dataset[action]}"]` : "#fridge .section-head .btn";
}

/* ---------- Toast with undo ---------- */

let toastTimer = null;
let undoAction = null;
let toastQuestion = null;

// With a `question` (from askIfGood), the toast also asks "Was it still good?" and stays a little longer.
function showToast(message, undo = null, question = null) {
  undoAction = undo;
  toastQuestion = question;
  byId("toast-region").innerHTML = `
    <div class="toast">
      <span>${escapeHtml(message)}</span>
      ${undo ? `<span aria-hidden="true">·</span><button type="button" class="toast-action" data-undo>${t("undo")}</button>` : ""}
      ${question ? `<span class="toast-question">${t("stillGood")}
        <button type="button" class="toast-action" data-good="yes">${t("goodYes")}</button>
        <button type="button" class="toast-action" data-good="no">${t("goodNo")}</button></span>` : ""}
    </div>`;
  startToastTimer();
}
function startToastTimer() {
  clearTimeout(toastTimer);
  if (byId("toast-region").firstElementChild) toastTimer = setTimeout(hideToast, toastQuestion ? 12000 : 6000);
}
function hideToast() {
  clearTimeout(toastTimer);
  undoAction = null;
  toastQuestion = null;
  byId("toast-region").innerHTML = "";
}
function runUndo() {
  const undo = undoAction;
  hideToast();
  if (undo) undo();
}

// What to record if the user answers. Null for a product whose state or place changed along the way,
// because its days then say nothing clear about either.
function askIfGood(f) {
  if (f.mixed) return null;
  const { category, state, place } = f;
  const food = modelFood(f);
  const predicted = predictDays(food, state, place, profile.fridgeTemp);
  return { name: feedbackName(f.name), food, category, state, place, fridgeTemp: profile.fridgeTemp, days: Math.max(0, daysBetween(f.added, today())), predicted };
}

function answerGood(value) {
  const answer = { ...toastQuestion, good: value === "yes" };
  const undo = undoAction;
  feedback.push(answer);
  update();
  showToast(t(answer.good ? "thanksGood" : "thanksBad"), () => {
    feedback = feedback.filter((x) => x !== answer);
    undo();
  });
}

/* ---------- Actions ---------- */

let currentScreen = "home";
let editingId = null;
let expiryTouched = false;

function navigate(screen) {
  currentScreen = screen;
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === screen));
  document.querySelectorAll(".nav [data-screen], .mobile-nav [data-screen]").forEach((b) => {
    const active = b.dataset.screen === screen;
    b.classList.toggle("active", active);
    if (active) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  if (screen === "profile") fillProfile();
  renderAll();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

const DIET_ICONS = { vegetarian: "🥦", vegan: "🌱" };
const ALLERGEN_ICONS = { dairy: "🥛", eggs: "🥚", gluten: "🌾", nuts: "🥜", fish: "🐟" };

// Diet and allergen tags for the recipe window, with the same icons as the Profile screen.
function dietTags(r) {
  const suits = r.diets.map((d) => `<span class="tag"><span aria-hidden="true">${DIET_ICONS[d]}</span> ${t(DIET_KEYS[d])}</span>`);
  const contains = r.allergens.map((a) => `<span class="tag allergen"><span aria-hidden="true">${ALLERGEN_ICONS[a]}</span> ${t(ALLERGEN_KEYS[a])}</span>`);
  return [
    suits.length ? `<span class="tag-label">${t("suits")}</span> ${suits.join("")}` : "",
    `<span class="tag-label">${t("contains")}</span> ${contains.join("") || `<span class="tag">${t("noAllergens")}</span>`}`,
  ].join(" ");
}

function starButtons(r) {
  const mine = ratings[r.id] || 0;
  const stars = [1, 2, 3, 4, 5].map(
    (n) =>
      `<button type="button" class="star ${n <= mine ? "on" : ""}" data-rate="${r.id}:${n}" aria-pressed="${n === mine}" aria-label="${t("rateAria", n)}">★</button>`,
  );
  return `<span class="stars" role="group" aria-label="${t("rateRecipe", escapeHtml(recipeText(r).name))}">${stars.join("")}</span>`;
}

function ratingRow(r) {
  let note = "";
  if (!ratings[r.id] && !r.own) note = askForRatings() ? t("tasteStart", ratingsNeeded()) : tasteText(r);
  return `<span class="tag-label">${t("rateThis")}</span>
    ${starButtons(r)}
    ${note ? `<span class="sub">${note}</span>` : ""}`;
}

// Pressing the current rating again clears it.
function rateRecipe(value) {
  const [id, stars] = value.split(":").map(Number);
  const before = ratings[id];
  if (before === stars) delete ratings[id];
  else ratings[id] = stars;
  if (!byId("recipe-modal").open) {
    // Rated from the home page, where the row now makes way for the next recipe.
    update(ratingsNeeded() ? "#starter-list .star" : "#home-recipes [data-recipe]");
    const name = recipeText(findRecipe(id)).name;
    return showToast(ratingsNeeded() ? t("ratedToast", name, stars) : t("tasteReady"), () => {
      if (before) ratings[id] = before;
      else delete ratings[id];
      update(`#starter-list [data-rate="${value}"]`);
    });
  }
  update();
  byId("recipe-rating").innerHTML = ratingRow(findRecipe(id));
  byId("recipe-rating").querySelector(`[data-rate="${value}"]`).focus();
}

function openRecipe(id) {
  const r = findRecipe(id);
  if (!r) return;
  const have = r.ingredients.filter(hasIngredient);
  const missing = missingFor(r);
  const text = recipeText(r);
  byId("recipe-modal-body").innerHTML = `
    <div class="modal-heading">
      <div class="big-emoji" aria-hidden="true">${escapeHtml(r.emoji)}</div>
      <h2 id="recipe-modal-title" tabindex="-1">${escapeHtml(text.name)}</h2>
      <button type="button" class="modal-close" data-close-modal aria-label="${t("closeRecipe")}">✕</button>
    </div>
    <p class="sub">${t("modalMeta", r.time, have.length, r.ingredients.length)}</p>
    <p class="tags">${dietTags(r)}</p>
    <div class="rating" id="recipe-rating">${ratingRow(r)}</div>
    ${text.description ? `<p>${escapeHtml(text.description)}</p>` : ""}
    <strong class="detail-label">${t("youHave")}</strong>
    <div class="pill-list">${have.map((k) => `<span class="pill">✓ ${escapeHtml(ingredientLabel(r, k))}</span>`).join("") || `<span class="sub">${t("noneYet")}</span>`}</div>
    <strong class="detail-label gap">${t("alsoNeed")}</strong>
    <div class="pill-list">${missing.map((i) => `<span class="pill missing">${escapeHtml(i)}</span>`).join("") || `<span class="sub">${t("nothingElse")}</span>`}</div>
    <h3>${t("howTo")}</h3>
    <ol>${text.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
    <div class="modal-actions">
      <button type="button" class="btn" data-cook="${r.id}" ${have.length ? "" : "disabled"}>${t("cooked")}</button>
      <button type="button" class="btn outline" data-shop="${r.id}" ${missing.length ? "" : "disabled"}>${t("addMissing")}</button>
    </div>
    ${r.own ? `<div class="own-actions">
      <button type="button" class="btn outline" data-edit-recipe="${r.id}">${t("editRecipe")}</button>
      <button type="button" class="btn outline danger-text" data-delete-recipe="${r.id}">${t("deleteRecipe")}</button>
    </div>` : ""}`;
  byId("recipe-modal").showModal();
  byId("recipe-modal-title").focus();
}

function closeRecipe() {
  byId("recipe-modal").close();
}

function takeFood(id) {
  const index = foods.findIndex((f) => f.id === id);
  if (index === -1) return null;
  const [food] = foods.splice(index, 1);
  return { food, index };
}

// Put removed products back in their original positions (in reverse order of removal).
function restoreFoods(removed) {
  removed
    .slice()
    .reverse()
    .forEach(({ food, index }) => foods.splice(index, 0, food));
}

function addSaving(amount) {
  if (stats.month !== thisMonth()) stats = freshStats();
  stats.saved = Math.round((stats.saved + amount) * 100) / 100;
}

function removeFood(id) {
  const next = neighbourAction(id, "remove");
  const taken = takeFood(id);
  if (!taken) return;
  update(next);
  showToast(
    t("removedToast", taken.food.name),
    () => {
      restoreFoods([taken]);
      update(`[data-remove="${id}"]`);
    },
    askIfGood(taken.food),
  );
}

// "Used" asks how much: a quarter, half, three quarters or all of what is left.
let usingId = null;

function useFood(id) {
  const f = foods.find((x) => x.id === id);
  if (!f) return;
  usingId = id;
  byId("use-title").textContent = t("useTitle", f.name);
  const parts = [0.25, 0.5, 0.75]
    .filter((q) => q < f.left - 0.001)
    .map((q) => `<button type="button" class="btn outline" data-use-amount="${q}">${t("useAmount", fraction(q))}</button>`);
  const all = f.left < 1 ? t("useAllLeft", fraction(f.left)) : t("useAll");
  byId("use-options").innerHTML = parts.join("") + `<button type="button" class="btn" data-use-amount="all">${all}</button>`;
  byId("use-sheet").showModal();
}

// The dates of a product that is opened, moved or cooked today. Only freezing and cooking can make
// food keep longer than it already did, and nothing brings back food that has expired.
function changedToday(f, state, place) {
  const { expires } = estimate({ ...f, state, place }, today());
  const renewed = (place === "freezer" && f.place !== "freezer") || (state === "Cooked" && f.state !== "Cooked");
  if (isExpired(f) || (!renewed && f.expires <= expires)) return { added: f.added, expires: f.expires, overridden: f.overridden, mixed: true };
  return { added: today(), expires, overridden: false, mixed: false };
}

// Using part of a sealed packet opens it, and opened food keeps for less time. Loose fruit and
// vegetables are left alone: taking two potatoes from the bag does not open the others.
function openPacket(f) {
  if (f.state !== "Unopened" || ["Vegetables", "Fruit"].includes(f.category)) return;
  Object.assign(f, changedToday(f, "Opened", f.place), { state: "Opened" });
}

// Take an amount (a fraction of the whole product) from the fridge and count the saving.
// Returns what undoUse needs to put it back.
function useAmount(id, amount) {
  const index = foods.findIndex((f) => f.id === id);
  const f = foods[index];
  const before = { ...f };
  const value = isExpired(f) ? 0 : valueOf(f) * Math.min(amount, f.left);
  const gone = amount >= f.left - 0.001;
  if (gone) foods.splice(index, 1);
  else {
    f.left = Math.round((f.left - amount) * 100) / 100;
    openPacket(f);
  }
  addSaving(value);
  return { before, index, value, gone, after: f };
}

function undoUse(uses) {
  uses
    .slice()
    .reverse()
    .forEach(({ before, index, value, gone }) => {
      if (gone) foods.splice(index, 0, before);
      else foods = foods.map((f) => (f.id === before.id ? before : f));
      addSaving(-value);
    });
}

function applyUse(choice) {
  byId("use-sheet").close();
  const f = foods.find((x) => x.id === usingId);
  if (!f) return;
  const next = neighbourAction(f.id, "used");
  const use = useAmount(f.id, choice === "all" ? f.left : Number(choice));
  const saved = use.value ? money(use.value) : "";
  update(use.gone ? next : `[data-used="${f.id}"]`);
  const useBy = use.after.expires === use.before.expires ? "" : formatDate(use.after.expires);
  showToast(
    use.gone ? t("usedToast", f.name, saved) : t("partUsedToast", f.name, fraction(f.left), saved, useBy),
    () => {
      undoUse([use]);
      update(`[data-used="${f.id}"]`);
    },
    askIfGood(use.before),
  );
}

// "I cooked this" asks how much of each ingredient went in, using the matching product that expires soonest.
let cookingId = null;

function cookRecipe(id) {
  const r = findRecipe(id);
  if (!r) return;
  const products = new Set();
  r.ingredients.forEach((keyword) => {
    const candidates = foods.filter((f) => !products.has(f) && isIngredient(f, keyword));
    if (candidates.length) products.add(candidates.reduce((a, b) => (b.expires < a.expires ? b : a)));
  });
  closeRecipe();
  if (!products.size) return;
  cookingId = id;
  byId("cook-options").innerHTML = [...products]
    .map((f) => {
      const parts = [0.25, 0.5, 0.75].filter((q) => q < f.left - 0.001);
      // Packets like eggs, milk or rice usually outlast one meal; fresh ingredients usually do not.
      const usual = ["Dairy", "Pantry"].includes(f.category) ? parts[0] : "all";
      const option = (value, text) => `<option value="${value}" ${value === (usual ?? "all") ? "selected" : ""}>${text}</option>`;
      return `<div class="cook-row">
        <label for="cook-${f.id}">${escapeHtml(f.name)}</label>
        <select id="cook-${f.id}" data-food="${f.id}">
          ${option(0, t("useNone"))}
          ${parts.map((q) => option(q, t("useAmount", fraction(q)))).join("")}
          ${option("all", f.left < 1 ? t("useAllLeft", fraction(f.left)) : t("useAll"))}
        </select>
      </div>`;
    })
    .join("");
  byId("cook-leftovers").value = "";
  byId("cook-sheet").showModal();
}

// What is left of a recipe goes in the fridge or freezer as one cooked product. Returns that product.
function addLeftovers(r, place) {
  const product = { name: recipeText(r).name, category: "Other", state: "Cooked", place, madeOf: r.ingredients.concat(r.extra) };
  const { expires } = estimate(product, today());
  const food = { id: newId(), ...product, emoji: r.emoji, added: today(), expires, quantity: "", overridden: false, left: 1 };
  foods.push(food);
  return food;
}

function applyCook(event) {
  event.preventDefault();
  byId("cook-sheet").close();
  const uses = [...byId("cook-options").querySelectorAll("select")]
    .filter((select) => select.value !== "0")
    .map((select) => useAmount(Number(select.dataset.food), select.value === "all" ? 1 : Number(select.value)));
  const r = findRecipe(cookingId);
  const place = byId("cook-leftovers").value;
  if (!uses.length && !place) return;
  const leftovers = place && addLeftovers(r, place);
  const focus = `[data-recipe="${cookingId}"]`;
  const value = uses.reduce((sum, use) => sum + use.value, 0);
  update(focus);
  showToast(t("cookedToast", recipeText(r).name, uses.length, value ? money(value) : "", leftovers ? formatDate(leftovers.expires) : ""), () => {
    foods = foods.filter((f) => f.id !== leftovers.id);
    undoUse(uses);
    update(focus);
  });
}

const listKey = (name) => wordsOf(name).join(" ");

function addToList(names) {
  const existing = new Map(list.map((item) => [listKey(item.name), item]));
  let added = 0;
  names.forEach((name) => {
    const key = listKey(name);
    const item = existing.get(key);
    if (!key || (item && !item.done)) return;
    if (item) {
      // Bought before and needed again: back on the list, without touching what is in the fridge.
      item.done = false;
      delete item.foodId;
    } else {
      const fresh = { id: newId(), name: name.trim(), done: false };
      list.push(fresh);
      existing.set(key, fresh);
    }
    added++;
  });
  return added;
}

function addMissingToList(id, button) {
  const r = findRecipe(id);
  if (!r) return;
  const added = addToList(missingFor(r));
  update();
  button.textContent = added ? t("addedToList", added) : t("alreadyOnList");
  button.disabled = true;
}

function clearList() {
  if (!list.length) return;
  const old = list;
  list = [];
  update("#list-input");
  showToast(t("listCleared"), () => {
    list = old;
    update();
  });
}

function productFromName(name) {
  const category = guessCategory(name) || "Other";
  const added = today();
  const state = soundsCooked(name) ? "Cooked" : "Unopened";
  const product = { name, category, state, place: placeFor(state, guessPlace(name, category)) };
  const { expires } = estimate(product, added);
  return { id: newId(), ...product, emoji: emojiFor(name, category), added, expires, quantity: "", overridden: false, left: 1 };
}

/* ---------- Add and edit form ---------- */

// Inline form errors: the message sits under the field and is linked to it for screen readers.
function showError(input, message) {
  const id = `${input.id}-error`;
  let el = byId(id);
  if (!el && message) {
    el = document.createElement("p");
    el.id = id;
    el.className = "field-error";
    (input.closest(".date-field") || input).after(el);
  }
  if (el) {
    el.textContent = message;
    el.hidden = !message;
  }
  const ids = (input.getAttribute("aria-describedby") || "").split(" ").filter((x) => x && x !== id);
  if (message) {
    input.setAttribute("aria-invalid", "true");
    ids.push(id);
  } else input.removeAttribute("aria-invalid");
  if (ids.length) input.setAttribute("aria-describedby", ids.join(" "));
  else input.removeAttribute("aria-describedby");
  return !message;
}

// Focus the first field with an error; returns true if there was one.
function focusFirstError(form) {
  const field = form.querySelector('[aria-invalid="true"]');
  if (field) field.focus();
  return Boolean(field);
}

let categoryTouched = false;
let stateTouched = false;
let placeTouched = false;
let dateTouched = false;
// While editing: what the saved expiry date was based on. The date only changes if one of these does.
let savedBasis = null;
const basisOf = (v) => JSON.stringify([v.name, v.category, v.state, v.place, v.added]);

// Until the user picks a category, a state or a place, guess them from the name. A name the app
// doesn't know goes under Other, with a hint asking the user to check the category.
function guessFormCategory() {
  if (categoryTouched) return;
  const name = byId("product-name").value.trim();
  const guess = guessCategory(name);
  const hint = byId("category-hint");
  hint.hidden = !name;
  hint.dataset.i18n = guess ? "categoryGuessed" : "categoryUnknown";
  hint.textContent = t(hint.dataset.i18n);
  byId("product-category").value = guess || "Other";
}
function guessFormState() {
  if (!stateTouched) byId("product-state").value = soundsCooked(byId("product-name").value) ? "Cooked" : "Unopened";
}
// While editing, the place stays as saved, apart from cooked food in a cupboard.
function guessFormPlace() {
  if (placeTouched) return;
  const saved = foods.find((f) => f.id === editingId);
  const place = saved ? saved.place : guessPlace(byId("product-name").value, byId("product-category").value);
  byId("product-place").value = placeFor(byId("product-state").value, place);
}

function formValues() {
  return {
    name: byId("product-name").value.trim(),
    category: byId("product-category").value,
    added: byId("product-date").value || today(),
    quantity: byId("product-quantity").value.trim(),
    state: byId("product-state").value,
    place: byId("product-place").value,
    madeOf: foods.find((f) => f.id === editingId)?.madeOf,
  };
}

// A new state or place on a saved product usually means it was opened, moved or cooked today.
// Returns its new dates, or null if nothing changed or the user has set the date themselves.
function formChange() {
  const f = foods.find((x) => x.id === editingId);
  if (!f || dateTouched || f.added === today()) return null;
  const { name, category, state, place } = formValues();
  return state === f.state && place === f.place ? null : changedToday({ ...f, name, category }, state, place);
}

// Recalculate the estimate. Once the user has typed their own expiry date, leave it alone.
function updateEstimate() {
  const saved = foods.find((f) => f.id === editingId);
  const change = formChange();
  if (saved && !dateTouched) byId("product-date").value = change ? change.added : saved.added;
  byId("date-note").hidden = !change;
  byId("date-note").innerHTML = change
    ? `${change.mixed ? "" : t("countedFromToday")} <button type="button" class="text-link" data-original-date>${t("originalDate", numericDate(saved.added))}</button>`
    : "";
  const v = formValues();
  const est = estimate(v, change ? today() : v.added);
  const expiryInput = byId("product-expiry");
  if (!expiryTouched || !expiryInput.value) {
    expiryTouched = false;
    expiryInput.value = change ? change.expires : savedBasis && savedBasis.key === basisOf(v) ? savedBasis.expires : est.expires;
  }
  limitDates();
  const expires = expiryInput.value;
  const n = daysBetween(today(), expires);
  const kept = change?.mixed && !expiryTouched;
  const differs = expires !== est.expires && !kept;
  const note = kept ? t("keptDate") : differs ? t(expiryTouched ? "yourDate" : "savedDate", formatDate(est.expires)) : escapeHtml(t("basedOn", basisText(est)));
  byId("estimate-preview").innerHTML = `
    ${t(n < 0 ? "expiredWord" : "expiresWord")} <strong>${formatDate(expires)}</strong>, ${relativeDays(n)}
    <span class="basis">(${note})</span>
    ${est.days === 0 && v.place === "cupboard" ? `<strong class="keep-cold">${t("keepCold")}</strong>` : ""}
    ${differs ? `<button type="button" class="text-link" data-use-estimate>${t("useEstimate")}</button>` : ""}`;
}

// A new state or place replaces the saved expiry date, even one the user typed before, but not one typed just now.
function stateOrPlaceChanged() {
  const f = foods.find((x) => x.id === editingId);
  const expiryInput = byId("product-expiry");
  if (f && !dateTouched && f.added !== today() && (!expiryTouched || expiryInput.value === f.expires)) {
    expiryTouched = Boolean(f.overridden) && !formChange();
    expiryInput.value = f.expires;
  }
  updateEstimate();
}

// The user is correcting a mistake: count from the saved date again.
function useOriginalDate() {
  const f = foods.find((x) => x.id === editingId);
  dateTouched = true;
  byId("product-date").value = f.added;
  if (!expiryTouched) {
    expiryTouched = Boolean(f.overridden);
    byId("product-expiry").value = f.expires;
  }
  updateEstimate();
  byId("product-date").focus();
}

// Nothing can be bought in the future, and an expiry date you pick can't be before today.
// The calendar greys out the other days. An estimate can still land in the past (food bought
// days ago), so the app can warn that it has probably gone off.
function limitDates() {
  const now = today();
  byId("product-date").max = now;
  byId("product-expiry").min = now;
  document.querySelectorAll(".date-field input").forEach((input) => {
    const shown = input.nextElementSibling;
    const ok = isDate(input.value);
    shown.querySelector(".date-text").textContent = ok ? numericDate(input.value) : t("datePlaceholder");
    shown.classList.toggle("is-empty", !ok);
  });
}

function resetForm() {
  editingId = null;
  expiryTouched = false;
  categoryTouched = false;
  stateTouched = false;
  placeTouched = false;
  dateTouched = false;
  savedBasis = null;
  byId("category-hint").hidden = true;
  byId("add-form").querySelectorAll("[aria-invalid]").forEach((el) => showError(el, ""));
  byId("add-form").reset();
  byId("product-date").value = today();
  renderHeader();
  updateEstimate();
}

function startAdd() {
  if (editingId !== null) resetForm();
  navigate("add");
}

function startEdit(id) {
  const f = foods.find((x) => x.id === id);
  if (!f) return;
  editingId = id;
  dateTouched = false;
  byId("product-name").value = f.name;
  byId("product-category").value = f.category;
  byId("product-date").value = f.added;
  byId("product-quantity").value = f.quantity === "Not specified" ? "" : f.quantity;
  byId("product-state").value = f.state;
  byId("product-place").value = f.place;
  byId("product-expiry").value = f.expires;
  expiryTouched = Boolean(f.overridden);
  categoryTouched = true;
  stateTouched = true;
  placeTouched = false;
  savedBasis = { key: basisOf(formValues()), expires: f.expires };
  byId("category-hint").hidden = true;
  updateEstimate();
  navigate("add");
}

function saveFood(event) {
  event.preventDefault();
  const name = byId("product-name");
  const date = byId("product-date");
  const expiry = byId("product-expiry");
  showError(name, name.value.trim() ? "" : t("errName"));
  const now = today();
  // Editing a product that has already expired keeps its old date unless the user changes it.
  const before = foods.find((f) => f.id === editingId)?.expires;
  const tooEarly = expiryTouched && expiry.value < now && expiry.value !== before;
  showError(date, !isDate(date.value) ? t("errDate") : date.value > now ? t("errDateFuture") : "");
  showError(expiry, !isDate(expiry.value) ? t("errExpiry") : tooEarly ? t("errExpiryPast") : "");
  if (focusFirstError(byId("add-form"))) return;
  updateEstimate();
  const change = formChange();
  const v = formValues();
  const est = estimate(v, v.added);
  const expires = byId("product-expiry").value;
  const product = {
    ...v,
    quantity: v.quantity || "Not specified",
    emoji: v.madeOf ? foods.find((f) => f.id === editingId).emoji : emojiFor(v.name, v.category),
    expires,
    overridden: change && !expiryTouched ? change.overridden : expiryTouched && expires !== est.expires,
  };
  const index = foods.findIndex((f) => f.id === editingId);
  if (index !== -1) {
    const old = foods[index];
    const moved = old.added === v.added && (old.state !== v.state || old.place !== v.place);
    foods[index] = { ...old, ...product, mixed: moved || (Boolean(old.mixed) && old.added === v.added) };
  }
  else foods.push({ id: newId(), ...product, left: 1 });
  resetForm();
  update();
  navigate("fridge");
}

/* ---------- Profile ---------- */

function fillProfile() {
  byId("profile-name").value = profile.name;
  document.querySelectorAll('[name="lang"]').forEach((r) => (r.checked = r.value === lang));
  document.querySelectorAll('[name="diet"]').forEach((r) => (r.checked = r.value === profile.diet));
  document.querySelectorAll('[name="allergy"]').forEach((c) => (c.checked = profile.allergies.includes(c.value)));
  document.querySelectorAll('[name="theme"]').forEach((r) => (r.checked = r.value === profile.theme));
  byId("fridge-temp").value = profile.fridgeTemp;
  byId("reset-confirm").hidden = true;
  byId("import-confirm").hidden = true;
  byId("import-error").hidden = true;
}

function readProfile() {
  profile.name = byId("profile-name").value.trim();
  profile.diet = document.querySelector('[name="diet"]:checked')?.value || "none";
  profile.allergies = [...document.querySelectorAll('[name="allergy"]:checked')].map((c) => c.value);
  profile.theme = document.querySelector('[name="theme"]:checked')?.value || "auto";
  profile.fridgeTemp = Number(byId("fridge-temp").value);
  applyTheme();
  const chosen = document.querySelector('[name="lang"]:checked')?.value || lang;
  if (chosen !== lang) {
    profile.lang = chosen;
    setLanguage(chosen);
    applyLanguage();
  }
  update();
}

function saveName(event) {
  event.preventDefault();
  const input = byId("name-input");
  const name = input.value.trim();
  if (!showError(input, name ? "" : t("errYourName"))) return input.focus();
  profile.name = name;
  update();
}

function skipName() {
  profile.skippedName = true;
  update();
}

function resetAll() {
  list = [];
  stats = freshStats();
  userRecipes = [];
  ratings = {};
  feedback = [];
  starterOffset = 0;
  profile = { ...cleanProfile({}), lang, theme: profile.theme };
  foods = seedFoods();
  saveAll();
  resetForm();
  navigate("home");
  showToast(t("resetDone"));
}

// Light or dark: "auto" follows the phone's setting; the status bar colour follows the page.
function applyTheme() {
  const root = document.documentElement;
  if (profile.theme === "light" || profile.theme === "dark") root.dataset.theme = profile.theme;
  else delete root.dataset.theme;
  const background = getComputedStyle(document.body).backgroundColor;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    if (root.dataset.theme) meta.setAttribute("content", background);
    else meta.setAttribute("content", meta.media.includes("dark") ? "#192D36" : "#EDF2F3");
  });
}

/* ---------- Your own recipes ---------- */

let editingRecipeId = null;
const formLines = (id, split = /\n/) =>
  byId(id).value.split(split).map((x) => x.trim()).filter(Boolean);
const checkedValues = (name) => [...document.querySelectorAll(`[name="${name}"]:checked`)].map((c) => c.value);

function openRecipeForm(id = null) {
  const r = id ? findRecipe(id) : null;
  editingRecipeId = r && r.own ? r.id : null;
  const form = byId("recipe-form");
  form.reset();
  form.querySelectorAll("[aria-invalid]").forEach((el) => showError(el, ""));
  byId("recipe-form-title").textContent = t(editingRecipeId ? "editRecipeTitle" : "recipeFormTitle");
  if (editingRecipeId) {
    byId("recipe-name").value = r.name;
    byId("recipe-emoji").value = r.emoji;
    byId("recipe-time").value = r.time;
    byId("recipe-ingredients").value = r.ingredients.join("\n");
    byId("recipe-extras").value = r.extra.join("\n");
    byId("recipe-steps").value = r.steps.join("\n");
    form.querySelectorAll('[name="recipe-diet"]').forEach((c) => (c.checked = r.diets.includes(c.value)));
    form.querySelectorAll('[name="recipe-allergen"]').forEach((c) => (c.checked = r.allergens.includes(c.value)));
  }
  if (byId("recipe-modal").open) closeRecipe();
  byId("recipe-form-sheet").showModal();
  byId("recipe-name").focus();
}

function saveRecipe(event) {
  event.preventDefault();
  const name = byId("recipe-name");
  const time = byId("recipe-time");
  const minutes = Number(time.value);
  const ingredients = formLines("recipe-ingredients", /[\n,]/);
  const steps = formLines("recipe-steps");
  showError(name, name.value.trim() ? "" : t("errRecipeName"));
  showError(time, Number.isInteger(minutes) && minutes >= 1 && minutes <= 600 ? "" : t("errTime"));
  showError(byId("recipe-ingredients"), ingredients.length ? "" : t("errIngredients"));
  showError(byId("recipe-steps"), steps.length ? "" : t("errSteps"));
  if (focusFirstError(byId("recipe-form"))) return;
  const [recipe] = cleanRecipes([
    {
      id: editingRecipeId ?? newId(),
      name: name.value.trim(),
      emoji: byId("recipe-emoji").value,
      time: minutes,
      ingredients,
      extra: formLines("recipe-extras", /[\n,]/),
      steps,
      diets: checkedValues("recipe-diet"),
      allergens: checkedValues("recipe-allergen"),
    },
  ]);
  const index = userRecipes.findIndex((r) => r.id === recipe.id);
  if (index === -1) userRecipes.push(recipe);
  else userRecipes[index] = recipe;
  byId("recipe-form-sheet").close();
  if (currentScreen !== "recipes") navigate("recipes");
  update(`[data-recipe="${recipe.id}"]`);
  showToast(t("recipeSaved", recipe.name));
}

function deleteRecipe(id) {
  const index = userRecipes.findIndex((r) => r.id === id);
  if (index === -1) return;
  const [removed] = userRecipes.splice(index, 1);
  closeRecipe();
  update("#new-recipe");
  showToast(t("recipeDeleted", removed.name), () => {
    userRecipes.splice(index, 0, removed);
    update(`[data-recipe="${removed.id}"]`);
  });
}

/* ---------- Backup ---------- */

// A backup is one JSON file. On phones files go to the share sheet (save to Files, send to yourself); elsewhere they download.
function exportBackup() {
  const data = { app: "LastBite", version: 3, exported: new Date().toISOString(), foods, profile, list, stats, recipes: userRecipes, ratings, feedback };
  saveFile(`lastbite-backup-${today()}.json`, "application/json", JSON.stringify(data, null, 2));
}

// The answers in the same columns as model/shelf_life.csv, without the product names the user typed.
function exportFeedback() {
  const rows = feedback.map((x) => [x.food, x.category, x.state, x.place, x.fridgeTemp, x.days, x.good, x.predicted].join(","));
  saveFile(`lastbite-answers-${today()}.csv`, "text/csv", ["food,category,state,place,fridge_temp,days,still_good,predicted_days", ...rows].join("\n") + "\n");
}

function saveFile(filename, type, text) {
  const blob = new Blob([text], { type });
  const file = typeof File === "function" ? new File([blob], filename, { type }) : null;
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file], title: "LastBite" }).then(() => showToast(t("exported")), () => {});
    return;
  }
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), { href: url, download: filename });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t("exported"));
}

let pendingImport = null;

async function readBackup(file) {
  byId("import-confirm").hidden = true;
  byId("import-error").hidden = true;
  pendingImport = null;
  try {
    const data = JSON.parse(await file.text());
    if (!data || data.app !== "LastBite" || !Array.isArray(data.foods)) throw new Error("not a LastBite backup");
    pendingImport = data;
    const day = String(data.exported || "").slice(0, 10);
    byId("import-question").textContent = t("importConfirm", isDate(day) ? formatDate(day) : "?", cleanFoods(data.foods).length, cleanRecipes(data.recipes).length);
    byId("import-confirm").hidden = false;
    byId("import-confirm").querySelector("[data-import-confirm]").focus();
  } catch {
    byId("import-error").textContent = t("importError");
    byId("import-error").hidden = false;
  }
}

function applySettings() {
  setLanguage(profile.lang || lang);
  applyLanguage();
  applyTheme();
  fillProfile();
}

function importBackup() {
  const data = pendingImport;
  pendingImport = null;
  if (!data) return;
  const before = { foods, profile, list, stats, userRecipes, ratings, feedback };
  foods = cleanFoods(data.foods);
  list = cleanList(data.list);
  userRecipes = cleanRecipes(data.recipes);
  ratings = cleanRatings(data.ratings);
  feedback = cleanFeedback(data.feedback);
  profile = cleanProfile(data.profile);
  if (!profile.lang) profile.lang = lang;
  stats = data.stats && data.stats.month === thisMonth() && Number.isFinite(data.stats.saved) ? data.stats : freshStats();
  lastId = Math.max(lastId, ...foods.map((f) => f.id), ...list.map((i) => i.id), ...userRecipes.map((r) => r.id));
  applySettings();
  update();
  showToast(t("restored"), () => {
    ({ foods, profile, list, stats, userRecipes, ratings, feedback } = before);
    applySettings();
    update();
  });
}

/* ---------- Installing the app ---------- */

let installEvent = null;
const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isAppleMobile = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

function renderInstall() {
  byId("install-panel").hidden = isStandalone();
  byId("install-button").hidden = !installEvent;
  byId("install-help").textContent = installEvent ? "" : t(isAppleMobile() ? "installIos" : "installOther");
}

async function installApp() {
  if (!installEvent) return;
  installEvent.prompt();
  await installEvent.userChoice.catch(() => null);
  installEvent = null;
  renderInstall();
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installEvent = event;
  renderInstall();
});
window.addEventListener("appinstalled", () => {
  installEvent = null;
  renderInstall();
  showToast(t("installed"));
});

// Swap the text written in index.html for the chosen language.
function applyLanguage() {
  document.documentElement.lang = lang;
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
  if (byId("add-form")) updateEstimate();
}

/* ---------- Events ---------- */

// A single click listener handles every button that carries a data-* action.
const clickActions = {
  screen: (value) => (value === "add" ? startAdd() : navigate(value)),
  recipe: (value) => openRecipe(Number(value)),
  edit: (value) => startEdit(Number(value)),
  used: (value) => useFood(Number(value)),
  remove: (value) => removeFood(Number(value)),
  cook: (value) => cookRecipe(Number(value)),
  rate: (value) => rateRecipe(value),
  moreStarters: () => moreStarters(),
  shop: (value, el) => addMissingToList(Number(value), el),
  closeModal: () => closeRecipe(),
  undo: () => runUndo(),
  good: (value) => answerGood(value),
  exportFeedback: () => exportFeedback(),
  useEstimate: () => {
    expiryTouched = false;
    savedBasis = null;
    showError(byId("product-expiry"), "");
    updateEstimate();
  },
  originalDate: () => useOriginalDate(),
  skipName: () => skipName(),
  clearList: () => clearList(),
  reset: () => (byId("reset-confirm").hidden = false),
  resetCancel: () => (byId("reset-confirm").hidden = true),
  resetConfirm: () => resetAll(),
  useAmount: (value) => applyUse(value),
  closeSheet: (value, el) => el.closest("dialog").close(),
  newRecipe: () => openRecipeForm(),
  editRecipe: (value) => openRecipeForm(Number(value)),
  deleteRecipe: (value) => deleteRecipe(Number(value)),
  export: () => exportBackup(),
  importConfirm: () => importBackup(),
  importCancel: () => {
    pendingImport = null;
    byId("import-confirm").hidden = true;
  },
  install: () => installApp(),
};
const toAttribute = (key) => "data-" + key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
const clickSelector = Object.keys(clickActions).map((k) => `[${toAttribute(k)}]`).join(", ");

document.addEventListener("click", (event) => {
  const el = event.target.closest(clickSelector);
  if (!el || el.disabled) return;
  const key = Object.keys(clickActions).find((k) => k in el.dataset);
  clickActions[key](el.dataset[key], el);
});

// A click on the backdrop lands on the <dialog> itself, not on its content.
byId("recipe-modal").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) closeRecipe();
});

// Hovering or focusing the toast pauses its timer, so there is always time to press Undo.
const toastRegion = byId("toast-region");
toastRegion.addEventListener("mouseenter", () => clearTimeout(toastTimer));
toastRegion.addEventListener("mouseleave", startToastTimer);
toastRegion.addEventListener("focusin", () => clearTimeout(toastTimer));
toastRegion.addEventListener("focusout", startToastTimer);

byId("food-search").addEventListener("input", renderInventory);
byId("food-filter").addEventListener("change", renderInventory);
byId("recipe-filter").addEventListener("change", renderRecipes);
byId("add-form").addEventListener("submit", saveFood);
byId("product-name").addEventListener("input", () => {
  guessFormCategory();
  guessFormState();
  guessFormPlace();
  updateEstimate();
});
byId("product-category").addEventListener("input", () => {
  categoryTouched = true;
  byId("category-hint").hidden = true;
  guessFormPlace();
  updateEstimate();
});
byId("product-place").addEventListener("input", () => {
  placeTouched = true;
  stateOrPlaceChanged();
});
byId("product-date").addEventListener("input", () => {
  dateTouched = true;
  updateEstimate();
});
byId("product-state").addEventListener("input", () => {
  stateTouched = true;
  guessFormPlace();
  stateOrPlaceChanged();
});
// A field's error clears as soon as the user edits it.
document.addEventListener("input", (event) => {
  if (event.target.getAttribute && event.target.getAttribute("aria-invalid")) showError(event.target, "");
});
// A click on a sheet's backdrop closes it, as for the recipe window.
document.querySelectorAll("dialog.sheet").forEach((sheet) =>
  sheet.addEventListener("click", (event) => {
    if (event.target === sheet) sheet.close();
  }),
);
byId("recipe-form").addEventListener("submit", saveRecipe);
byId("cook-form").addEventListener("submit", applyCook);
byId("import-file").addEventListener("change", (event) => {
  const file = event.target.files[0];
  event.target.value = "";
  if (file) readBackup(file);
});
// The date fields are for picking only: typed digits would land in the browser's hidden boxes,
// which are often month first. Enter or Space opens the calendar; Alt+Down still works too.
document.querySelectorAll(".date-field input").forEach((input) =>
  input.addEventListener("keydown", (event) => {
    if (["Tab", "Escape"].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    if (event.key === "Enter" || event.key === " ") {
      try {
        input.showPicker();
      } catch {
        // Not allowed here (for example inside a preview frame); a click still opens it.
      }
    }
  }),
);
byId("product-expiry").addEventListener("input", () => {
  expiryTouched = true;
  updateEstimate();
});
byId("name-form").addEventListener("submit", saveName);
byId("profile-form").addEventListener("input", readProfile);
byId("profile-form").addEventListener("submit", (event) => event.preventDefault());
byId("list-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = byId("list-input");
  if (addToList([input.value])) update();
  input.value = "";
});
// Ticking an item means you bought it, so it goes into the fridge as an unopened product bought today.
byId("shopping-list").addEventListener("change", (event) => {
  const item = list.find((i) => i.id === Number(event.target.dataset.toggle));
  if (!item) return;
  const focus = `[data-toggle="${item.id}"]`;
  item.done = event.target.checked;
  if (!item.done) {
    // Unticking takes back the product that ticking added.
    const taken = takeFood(item.foodId);
    delete item.foodId;
    update(focus);
    if (!taken) return;
    return showToast(t("removedToast", taken.food.name), () => {
      restoreFoods([taken]);
      Object.assign(item, { done: true, foodId: taken.food.id });
      update(focus);
    });
  }
  const product = productFromName(item.name);
  foods.push(product);
  item.foodId = product.id;
  update(focus);
  showToast(t("boughtToast", item.name), () => {
    foods = foods.filter((f) => f.id !== product.id);
    item.done = false;
    delete item.foodId;
    update(focus);
  });
});

/* ---------- Coming back to the app ---------- */

// An installed app can stay open for days, so the days left are redrawn when the date changes.
let shownDay = today();
function refreshDay() {
  if (today() === shownDay) return;
  shownDay = today();
  // A form nobody has started on moves to the new date; one in progress keeps its own.
  if (editingId === null && !dateTouched && !byId("product-name").value.trim()) byId("product-date").value = shownDay;
  updateEstimate();
  renderAll();
}

// Another tab saved: show its data here, or the next save from this tab would undo it.
// This must not save, or the tabs would keep answering each other.
function syncTabs() {
  const saved = store.get("stamp", null);
  if (saved === null || saved === stamp) return;
  loadSaved();
  // These hold on to products as they were before.
  hideToast();
  byId("use-sheet").close();
  byId("cook-sheet").close();
  applySettings();
  renderAll();
}
window.addEventListener("storage", (event) => {
  if (event.key === "lastbite.stamp") syncTabs();
});

function comeBack() {
  if (document.visibilityState !== "visible") return;
  syncTabs();
  refreshDay();
}
document.addEventListener("visibilitychange", comeBack);
window.addEventListener("pageshow", comeBack);
setInterval(refreshDay, 60000);

/* ---------- Start ---------- */

if (stamp === null) saveAll(); // stores the demo data on the first visit
byId("name-form").noValidate = true;
byId("name-input").enterKeyHint = "done";
applyTheme();
applyLanguage();
resetForm();
renderAll();

// Offline support when served over http(s); in a sandboxed preview this is simply skipped.
try {
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
} catch {
  /* service workers unavailable */
}
