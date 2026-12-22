"""Generate the two synthetic datasets behind LastBite's models.

    shelf_life.csv  how many days a product lasted, for the expiry predictor
    ratings.csv     star ratings that invented people gave the app's recipes, for the recommender

Nothing here was measured. The numbers encode our own assumptions plus random variation.
The seed is fixed, so running this again produces the same files.
"""

from pathlib import Path

import numpy as np
import pandas as pd

HERE = Path(__file__).parent
SEED = 42
N_PRODUCTS = 12000
N_COOKED = 4000
N_PEOPLE = 300

BOUGHT = ["Unopened", "Opened", "Fresh produce"]
STATES = BOUGHT + ["Cooked"]
PLACES = ["fridge", "freezer", "cupboard"]

# food: (category, fridge days per state in BOUGHT, freezer days, cupboard days per state in BOUGHT)
# The fridge column is V2's cautious table. A 0 means the food should not be kept there.
# Names starting with "any " stand for a product the app does not recognise, one per category.
FOODS = {
    "chicken": ("Meat & fish", [2, 1, 2], 90, [0, 0, 0]),
    "mince": ("Meat & fish", [2, 1, 2], 90, [0, 0, 0]),
    "fish": ("Meat & fish", [2, 1, 2], 90, [0, 0, 0]),
    "salmon": ("Meat & fish", [2, 1, 2], 60, [0, 0, 0]),
    "beef": ("Meat & fish", [4, 3, 3], 120, [0, 0, 0]),
    "pork": ("Meat & fish", [4, 3, 3], 120, [0, 0, 0]),
    "ham": ("Meat & fish", [14, 4, 4], 30, [0, 0, 0]),
    "milk": ("Dairy", [7, 3, 3], 30, [0, 0, 0]),
    "yogurt": ("Dairy", [14, 5, 5], 30, [0, 0, 0]),
    "feta": ("Dairy", [30, 7, 7], 60, [0, 0, 0]),
    "cheese": ("Dairy", [60, 21, 21], 90, [0, 0, 0]),
    "egg": ("Dairy", [21, 21, 21], 30, [10, 10, 10]),
    "butter": ("Dairy", [60, 30, 30], 180, [2, 1, 1]),
    "spinach": ("Vegetables", [5, 3, 5], 180, [1, 1, 1]),
    "lettuce": ("Vegetables", [5, 3, 5], 14, [1, 1, 1]),
    "salad": ("Vegetables", [5, 3, 5], 14, [1, 1, 1]),
    "mushroom": ("Vegetables", [5, 3, 5], 120, [1, 1, 1]),
    "tomato": ("Vegetables", [7, 2, 7], 90, [5, 1, 5]),
    "pepper": ("Vegetables", [7, 2, 7], 180, [4, 1, 4]),
    "cucumber": ("Vegetables", [7, 2, 7], 14, [3, 1, 3]),
    "zucchini": ("Vegetables", [7, 2, 7], 90, [3, 1, 3]),
    "carrot": ("Vegetables", [21, 5, 21], 180, [4, 1, 4]),
    "potato": ("Vegetables", [30, 5, 30], 60, [30, 1, 30]),
    "onion": ("Vegetables", [30, 5, 30], 120, [30, 1, 30]),
    "lemon": ("Fruit", [21, 5, 21], 90, [7, 1, 7]),
    "berry": ("Fruit", [3, 2, 3], 180, [1, 1, 1]),
    "strawberry": ("Fruit", [3, 2, 3], 180, [1, 1, 1]),
    "banana": ("Fruit", [5, 1, 5], 90, [4, 1, 4]),
    "apple": ("Fruit", [30, 2, 30], 120, [10, 1, 10]),
    "bread": ("Pantry", [5, 4, 4], 60, [5, 4, 4]),
    "rice": ("Pantry", [365, 180, 180], 180, [365, 180, 180]),
    "pasta": ("Pantry", [365, 180, 180], 180, [365, 180, 180]),
    "any Vegetables": ("Vegetables", [7, 3, 5], 120, [2, 1, 2]),
    "any Fruit": ("Fruit", [7, 2, 5], 120, [4, 1, 3]),
    "any Dairy": ("Dairy", [10, 4, 4], 30, [0, 0, 0]),
    "any Meat & fish": ("Meat & fish", [2, 2, 2], 60, [0, 0, 0]),
    "any Pantry": ("Pantry", [180, 60, 30], 180, [180, 60, 30]),
    "any Other": ("Other", [7, 3, 5], 30, [2, 1, 1]),
}

NOT_TEMPERATURE_SENSITIVE = {"rice", "pasta", "any Pantry"}

# Once cooked, foods keep about equally long: 3 to 4 days in the fridge according to the USDA.
# Rice is the exception, because of Bacillus cereus: Food Standards Scotland says 24 hours.
COOKED = {"fridge": 3, "freezer": 60, "cupboard": 0}
COOKED_RICE_FRIDGE = 1

# What each built-in recipe is like. The ids are the ones in script.js.
TRAITS = ["greek", "meat", "fish", "sweet", "salad", "carbs", "eggs", "veggie", "quick"]
RECIPES = {
    1: ["meat", "carbs"],
    2: ["eggs", "quick"],
    3: ["meat", "carbs"],
    4: ["carbs", "veggie", "quick"],
    5: ["greek", "salad", "quick"],
    6: ["greek", "eggs", "quick"],
    7: ["greek", "salad", "quick"],
    8: ["greek", "carbs", "veggie"],
    9: ["greek", "meat"],
    10: ["greek", "salad", "quick"],
    11: ["greek", "eggs", "veggie"],
    12: ["carbs", "eggs", "veggie"],
    13: ["carbs"],
    14: ["sweet", "eggs", "quick"],
    15: ["sweet", "quick"],
    16: ["meat", "carbs", "quick"],
    17: ["carbs"],
    18: ["fish", "carbs"],
    19: ["greek", "veggie"],
    20: ["greek", "carbs", "veggie"],
    21: ["carbs", "veggie"],
    22: ["greek", "veggie"],
    23: ["carbs", "quick"],
    24: ["sweet", "quick"],
}
VEGAN = {8, 13, 19, 20, 21, 22, 23, 24}

# How much each kind of person likes each trait, in stars added to or taken from a neutral 3.
TASTES = {
    "greek classics": {"greek": 1.5, "salad": 0.5, "sweet": -1.0, "meat": -0.5, "carbs": -0.5},
    "meat lover": {"meat": 1.8, "salad": -1.2, "veggie": -0.8, "sweet": -0.5, "fish": 0.3, "eggs": -0.3},
    "light eater": {"salad": 1.5, "fish": 1.5, "veggie": 0.8, "carbs": -1.0, "meat": -0.6},
    "sweet tooth": {"sweet": 1.8, "eggs": 0.5, "fish": -1.2, "greek": -0.6},
    "comfort carbs": {"carbs": 1.4, "salad": -1.2, "fish": -0.6, "sweet": 0.2},
    "vegetarian": {"greek": 0.6, "salad": 0.8, "eggs": 0.6, "veggie": 0.6},
    "vegan": {"veggie": 0.8, "greek": 0.4, "sweet": 0.3},
}


def table_days(food, state, place):
    """Days the food keeps at 4 C, from the tables above."""
    if state == "Cooked":
        return COOKED_RICE_FRIDGE if food == "rice" and place == "fridge" else COOKED[place]
    _, fridge, freezer, cupboard = FOODS[food]
    if place == "freezer":
        return freezer * (0.7 if state == "Opened" else 1)
    return (fridge if place == "fridge" else cupboard)[BOUGHT.index(state)]


def shelf_life(rng, n, states):
    rows = []
    for _ in range(n):
        food = rng.choice(list(FOODS))
        category = FOODS[food][0]
        state = rng.choice(states)
        place = rng.choice(PLACES, p=[0.6, 0.2, 0.2])
        temperature = round(float(np.clip(rng.normal(4.5, 1.8), 1, 10)))
        typical = table_days(food, state, place)
        # Every 5 degrees above 4 C halves the time food keeps in the fridge. A colder fridge
        # stretches it, but not for cooked food, where the advice is the same for any cold fridge.
        if place == "fridge" and state == "Cooked":
            typical *= 2 ** (-(max(temperature, 4) - 4) / 5)
        elif place == "fridge" and food not in NOT_TEMPERATURE_SENSITIVE:
            typical *= 2 ** (-(temperature - 4) / 5)
        # The table is cautious, so the typical product lasts a little longer than it says.
        days = round(typical * 1.25 * rng.lognormal(0, 0.2))
        rows.append((food, category, state, place, temperature, days))
    return pd.DataFrame(rows, columns=["food", "category", "state", "place", "fridge_temp", "days"])


def ratings(rng):
    kinds = list(TASTES)
    recipe_ids = np.array(list(RECIPES))
    appeal = dict(zip(RECIPES, rng.normal(0.2, 0.3, len(RECIPES))))
    rows = []
    for person in range(1, N_PEOPLE + 1):
        kind = rng.choice(kinds)
        likes = {t: TASTES[kind].get(t, 0) + rng.normal(0, 0.3) for t in TRAITS}
        can_eat = recipe_ids
        if kind == "vegetarian":
            can_eat = [r for r in recipe_ids if not {"meat", "fish"} & set(RECIPES[r])]
        if kind == "vegan":
            can_eat = [r for r in recipe_ids if r in VEGAN]
        tried = rng.choice(can_eat, size=min(rng.integers(11, 18), len(can_eat)), replace=False)
        for r in sorted(tried):
            stars = 3 + appeal[r] + sum(likes[t] for t in RECIPES[r]) + rng.normal(0, 0.5)
            rows.append((person, r, int(np.clip(round(stars), 1, 5))))
    return pd.DataFrame(rows, columns=["person", "recipe_id", "stars"])


if __name__ == "__main__":
    bought = shelf_life(np.random.default_rng(SEED), N_PRODUCTS, BOUGHT)
    cooked = shelf_life(np.random.default_rng(SEED + 2), N_COOKED, ["Cooked"])
    products = pd.concat([bought, cooked])
    products.to_csv(HERE / "shelf_life.csv", index=False)
    stars = ratings(np.random.default_rng(SEED + 1))
    stars.to_csv(HERE / "ratings.csv", index=False)
    print(f"shelf_life.csv: {len(products)} products")
    print(f"ratings.csv: {len(stars)} ratings from {stars.person.nunique()} people")
