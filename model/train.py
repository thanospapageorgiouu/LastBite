"""Train LastBite's two models on the synthetic data and export them to models.js.

1. Expiry predictor: a regression decision tree (CART). It asks yes/no questions like the tree
   from class. Because it predicts a number, it picks cuts by squared error, not Gini.
2. Recipe recommender: k-nearest neighbours, with the match score from class.

Run generate_data.py first.
"""

import json
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeRegressor, export_text

from generate_data import BOUGHT, FOODS, PLACES, STATES

HERE = Path(__file__).parent
SEED = 42

# Each leaf answers with this quantile of its products, not the average, so estimates lean early.
CAUTION = 0.25

# The fridge temperature means nothing for food kept elsewhere, so those rows all get this value.
NEUTRAL_TEMP = 4

# Fewest recipes two people must both have rated before they can be compared.
MIN_COMMON = 3


# ---------- 1. Expiry predictor ----------

FEATURES = [f"usual_{x}" for x in PLACES + STATES] + ["opened", "fresh", "cooked", "freezer", "cupboard", "fridge_temp", "usual_here"]
COOLEST = 1


def food_profiles(train):
    """Describe each food by its average log-days: in each place, in each state, then in each place and state.

    A tree needs numbers to cut on, and this puts foods that keep equally long next to each other.
    """
    log_days = np.log1p(train.days)
    profiles = {}
    for food in FOODS:
        mine = train.food == food
        by_place = [log_days[mine & (train.place == p)].mean() for p in PLACES]
        by_state = [log_days[mine & (train.state == s) & (train.place == "fridge")].mean() for s in STATES]
        by_both = [log_days[mine & (train.place == p) & (train.state == s)].mean() for p in PLACES for s in STATES]
        profiles[food] = [round(float(x), 3) for x in by_place + by_state + by_both]
    return profiles


def make_features(data, profiles):
    profile = np.array([profiles[f] for f in data.food])
    general = len(PLACES + STATES)
    usual, by_both = profile[:, :general], profile[:, general:]
    here = [PLACES.index(p) * len(STATES) + STATES.index(s) for p, s in zip(data.place, data.state)]
    usual_here = by_both[np.arange(len(data)), here]
    temperature = np.where(data.place == "fridge", data.fridge_temp, NEUTRAL_TEMP)
    flags = np.column_stack(
        [data.state == "Opened", data.state == "Fresh produce", data.state == "Cooked", data.place == "freezer", data.place == "cupboard", temperature]
    )
    return np.column_stack([usual, flags, usual_here]).astype(float)


def fit_tree(train, depth, leaf_size):
    profiles = food_profiles(train)
    X = make_features(train, profiles)
    tree = DecisionTreeRegressor(max_depth=depth, min_samples_leaf=leaf_size, random_state=SEED)
    tree.fit(X, np.log1p(train.days))
    leaf_of = tree.apply(X)
    leaf_days = {int(leaf): int(np.quantile(train.days[leaf_of == leaf], CAUTION)) for leaf in np.unique(leaf_of)}
    return tree, profiles, leaf_days


def predict_days(model, data):
    """The tree's answer, made consistent.

    Small leaves are noisy, so on its own the tree sometimes says that a warmer fridge or an opened
    packet keeps food longer. Taking the shortest answer over every cooler temperature, and over the
    unopened packet too, rules that out and can only make an estimate more cautious.
    """
    tree, profiles, leaf_days = model
    shortest = np.full(len(data), np.inf)
    for state in [data.state, data.state.where(data.state != "Opened", "Unopened")]:
        for t in range(COOLEST, 11):
            cooler = data.assign(state=state, fridge_temp=np.minimum(data.fridge_temp, t))
            answer = [leaf_days[leaf] for leaf in tree.apply(make_features(cooler, profiles))]
            shortest = np.minimum(shortest, answer)
    return shortest.astype(int)


def caution_loss(actual, predicted):
    """Quantile loss on log-days: predicting too long costs three times as much as too short."""
    gap = np.log1p(actual) - np.log1p(predicted)
    return float(np.mean(np.where(gap >= 0, CAUTION * gap, (CAUTION - 1) * gap)))


def v2_table(data):
    """What V2 would have said: it knew the food and the state, not the place or the temperature, or cooked food."""
    return np.array([FOODS[f][1][BOUGHT.index(s)] for f, s in zip(data.food, data.state)])


def train_expiry():
    data = pd.read_csv(HERE / "shelf_life.csv")
    # Cooked food is split on its own, so the other products land in the same groups as before it was added.
    parts = []
    for group in (data[data.state != "Cooked"], data[data.state == "Cooked"]):
        rest, test = train_test_split(group, test_size=0.2, random_state=SEED)
        parts.append((rest, test, *train_test_split(rest, test_size=0.25, random_state=SEED)))
    rest, test, train, validation = (pd.concat(part) for part in zip(*parts))

    print("EXPIRY PREDICTOR (decision tree)")
    print(f"train {len(train)}, validation {len(validation)}, test {len(test)} products\n")
    options = []
    for depth in [4, 6, 8, 10, 12, 14, 16]:
        for leaf_size in [5, 10, 20]:
            loss = caution_loss(validation.days, predict_days(fit_tree(train, depth, leaf_size), validation))
            options.append((loss, depth, leaf_size))
    loss, depth, leaf_size = min(options)
    for d in sorted({o[1] for o in options}):
        print(f"  depth {d:>2}: best validation loss {min(o[0] for o in options if o[1] == d):.4f}")
    print(f"chosen: depth {depth}, at least {leaf_size} products per leaf\n")

    model = fit_tree(rest, depth, leaf_size)
    cooked = test[test.state == "Cooked"]
    test = test[test.state != "Cooked"]
    predicted = predict_days(model, test)
    fridge = (test.place == "fridge").to_numpy()
    print(f"{'test products':<24}{'model':>18}{'V2 table':>18}")
    for name, rows in [("all", np.ones(len(test), bool)), ("fridge", fridge), ("freezer or cupboard", ~fridge)]:
        cells = []
        for guess in (predicted, v2_table(test)):
            error = guess[rows] - test.days.to_numpy()[rows]
            cells.append(f"{np.abs(error).mean():6.1f}d {np.mean(error > 0):6.0%} late")
        print(f"{name:<24}{cells[0]:>18}{cells[1]:>18}")
    error = predict_days(model, cooked) - cooked.days.to_numpy()
    print(f"{'cooked':<24}{f'{np.abs(error).mean():6.1f}d {np.mean(error > 0):6.0%} late':>18}{'did not know it':>18}")
    print(f"(mean absolute error in days, and how often the estimate was too long)")
    print(f"loss: model {caution_loss(test.days, predicted):.4f}, V2 table {caution_loss(test.days, v2_table(test)):.4f}\n")
    print("first questions of the tree:")
    print(export_text(model[0], feature_names=FEATURES, max_depth=2))
    return model


def export_tree(model):
    tree, profiles, leaf_days = model
    t = tree.tree_
    nodes = []
    for i in range(t.node_count):
        if t.children_left[i] == -1:
            nodes.append([leaf_days[i]])
        else:
            nodes.append([int(t.feature[i]), float(t.threshold[i]), int(t.children_left[i]), int(t.children_right[i])])
    return {"foods": profiles, "places": PLACES, "states": STATES, "neutralTemp": NEUTRAL_TEMP, "coolest": COOLEST, "nodes": nodes}


# ---------- 2. Recipe recommender ----------


def match_scores(mine, people):
    """The class formula: match = 1 - (average star gap) / 4, over recipes both have rated."""
    both = ~np.isnan(people) & ~np.isnan(mine)
    common = both.sum(axis=1)
    gaps = np.where(both, np.abs(people - mine), 0).sum(axis=1)
    return np.where(common >= MIN_COMMON, 1 - gaps / np.maximum(common, 1) / 4, -1)


def predict_stars(mine, people, recipe, k):
    match = match_scores(mine, people)
    nearest = np.argsort(-match, kind="stable")[:k]
    voters = [p for p in nearest if match[p] > 0 and not np.isnan(people[p, recipe])]
    if not voters:
        return None
    return float(np.average(people[voters, recipe], weights=match[voters]))


def hidden_rating_errors(people, others, k, known, rng):
    """Hide one rating at a time and predict it from `known` of the person's other ratings (None: all)."""
    model, average = [], []
    recipe_average = np.nanmean(others, axis=0)
    for person in people:
        rated = np.flatnonzero(~np.isnan(person))
        for recipe in rated:
            visible = rated[rated != recipe]
            if known:
                visible = rng.choice(visible, known, replace=False)
            mine = np.full(len(person), np.nan)
            mine[visible] = person[visible]
            guess = predict_stars(mine, others, recipe, k)
            model.append(abs((recipe_average[recipe] if guess is None else guess) - person[recipe]))
            average.append(abs(recipe_average[recipe] - person[recipe]))
    return np.mean(model), np.mean(average)


def train_recommender():
    table = pd.read_csv(HERE / "ratings.csv").pivot(index="person", columns="recipe_id", values="stars")
    people = table.to_numpy(float)
    order = np.random.default_rng(SEED).permutation(len(people))
    train, validation, test = people[order[:200]], people[order[200:250]], people[order[250:]]

    print("RECIPE RECOMMENDER (k-NN)")
    print(f"train {len(train)}, validation {len(validation)}, test {len(test)} people\n")
    scores = {}
    for k in [1, 3, 5, 10, 15, 20, 30, 50, 100, 200]:
        few, _ = hidden_rating_errors(validation, train, k, MIN_COMMON, np.random.default_rng(SEED))
        many, _ = hidden_rating_errors(validation, train, k, None, None)
        scores[k] = (few + many) / 2
        print(f"  K {k:>3}: error {few:.2f} stars knowing 3 ratings, {many:.2f} knowing them all")
    k = min(scores, key=scores.get)
    print(f"chosen: K = {k}\n")
    for label, known in [("3 ratings", 3), ("5 ratings", 5), ("all ratings", None)]:
        model, average = hidden_rating_errors(test, train, k, known, np.random.default_rng(SEED))
        print(f"test, knowing {label:<12} k-NN {model:.2f} stars, recipe average {average:.2f} stars")
    return {
        "k": k,
        "minCommon": MIN_COMMON,
        "recipes": [int(r) for r in table.columns],
        "people": [[0 if np.isnan(x) else int(x) for x in person] for person in people],
    }


# ---------- Export ----------


def write_check_cases(expiry, taste):
    """Predictions made here in Python, for check.js to compare with the browser code."""
    rng = np.random.default_rng(SEED)
    grid = pd.DataFrame(
        [(f, s, p, t) for f in FOODS for s in STATES for p in PLACES for t in range(1, 11)],
        columns=["food", "state", "place", "fridge_temp"],
    )
    days = [[*row, int(d)] for row, d in zip(grid.itertuples(index=False, name=None), predict_days(expiry, grid))]
    people = np.array(taste["people"], float)
    people[people == 0] = np.nan
    stars = []
    for _ in range(200):
        mine = np.full(people.shape[1], np.nan)
        rated = rng.choice(people.shape[1], rng.integers(3, 12), replace=False)
        mine[rated] = rng.integers(1, 6, len(rated))
        ratings = {taste["recipes"][i]: int(mine[i]) for i in rated}
        stars.append([ratings, [predict_stars(mine, people, r, taste["k"]) for r in range(people.shape[1])]])
    (HERE / "check_cases.json").write_text(json.dumps({"days": days, "stars": stars}, separators=(",", ":")) + "\n")


if __name__ == "__main__":
    expiry = train_expiry()
    taste = train_recommender()
    compact = lambda x: json.dumps(x, separators=(",", ":"))
    (HERE.parent / "models.js").write_text(
        "// Trained models, written by model/train.py. Do not edit by hand.\n"
        f"const EXPIRY_MODEL = {compact(export_tree(expiry))};\n"
        f"const TASTE_MODEL = {compact(taste)};\n"
    )
    write_check_cases(expiry, taste)
    print("\nwrote models.js and check_cases.json")
