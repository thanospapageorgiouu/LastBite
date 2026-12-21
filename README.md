# LastBite

LastBite keeps track of the food in your fridge, predicts when each item will go off and suggests recipes that use it up in time. It started as a university team project.

It runs in the browser on a phone or computer, in English and Greek. There is no account and no server, and once installed it works offline.

![The home page, the form for adding a product and a recipe, on a phone](docs/screenshot.png)

## Run it

There is nothing to install or build. Download the repository and open `index.html` in a browser, or serve the folder and go to http://localhost:8000:

```sh
python3 -m http.server
```

To install it on a phone, the app has to be on an https address such as GitHub Pages, which is not turned on for this repository yet. On Android, use the Install button on the Profile page. On iPhone, tap Share and then Add to Home Screen.

## What it does

**Fridge**

- Add a product and the app predicts its expiry date from the food, whether it is opened, where you keep it and how cold your fridge is. You can always set your own date.
- The home page shows what to use first and warns you about food that expires today or tomorrow, or already has.
- Edit a product, mark all or part of it as used, or remove it. Using and removing can be undone.
- "Waste avoided" estimates the money you saved this month by using food in time.

**Recipes**

- There are 24 recipes, many of them Greek and eight of them vegan. You can add your own.
- Recipes that use food about to expire come first. Expired food never counts as an ingredient.
- Rate three recipes and the app starts predicting which others you will like.
- "I cooked this" takes what you used out of the fridge. Missing ingredients can go on the shopping list, and ticking them there puts them in the fridge.

**Profile**

- Set your diet and allergies to hide recipes that don't fit.
- Switch between English and Greek, or between light and dark.
- Save a backup file and open it on another device.

## The two models

We generated synthetic data, trained both models on it in Python and exported them to `models.js`, which the app runs in the browser.

| | Expiry predictor | Recipe recommender |
|---|---|---|
| Method | Decision tree | k-nearest neighbours (k-NN), K = 15 |
| Data | 12,000 invented products | 3,935 ratings from 300 invented people |
| Input | Food, state, storage place, fridge temperature | Your star ratings |
| Output | Days until the food goes off | The stars you would give a recipe |
| Average error on test data | 8.5 days | 0.78 stars after 3 ratings, 0.66 with all ratings |
| Baseline on the same data | 24.9 days (the fixed table from V2) | 0.89 stars (the recipe's average) |

We invented the data, so these scores show how well the models learned our own assumptions. They are not evidence about real food safety or real people's tastes.

### Expiry predictor

The tree asks yes/no questions, like the one we saw in class. That one chose between classes with the Gini index. Ours predicts a number of days, so it picks its questions by squared error.

It leans early on purpose, because a date that is too late is worse than one that is too early. On the test data 14% of its dates were too late, against 30% for V2's table. Most of the improvement comes from knowing where the food is kept, which V2 never asked. For food in the fridge the gap is small: 6.2 days against 7.1.

The first version of the tree gave unopened feta 16 days, when our data assumed about 30. We doubled the data and added one input, how long that food usually lasts in that place and state. Feta now gets 32 days.

### Recipe recommender

This is the k-NN method from class. The app compares your ratings with those of the invented people, using match = 1 − (average star gap) ÷ 4. The 15 closest people vote on each recipe, and the closer they are, the more their vote counts. We tried ten values of K and kept the one with the lowest error on people held back from the comparison.

### Learning from real use

When you use or remove a product, the app asks "Was it still good?". If it went off early, the next estimate for the same food gets shorter. An answer never makes an estimate longer than the model's.

You can export your answers from the Profile page as a CSV file and compare them with the predictions using `model/check_answers.py`. We don't retrain the tree on them yet. "Still good after 3 days" doesn't say how long the food would have lasted, so the answers don't fit the training data as they are.

### Train them again

```sh
python3 -m venv .venv && .venv/bin/pip install -r model/requirements.txt
.venv/bin/python model/generate_data.py
.venv/bin/python model/train.py
node model/check.js
```

The last command checks that the browser code gives the same predictions as Python.

## Known issues

**Some product names are misread.** The app looks for a food it knows inside the name, so "Cheese sandwich" counts as cheese. First we tried looking only at the last word, but then "Chicken breast" was no longer chicken. We then added a list of exceptions, which fixed common cases such as coconut milk, peanut butter and tomato sauce. Anything not on the list can still be misread.

**The tree can contradict itself.** Where it has few examples, it sometimes says food lasts longer in a warmer fridge. We tried forbidding that during training, but then it gave cheese 11 days in a cupboard instead of 0. Now the app also asks the tree about every colder temperature and takes the shortest answer. The dates are consistent, but the tree underneath still has the problem.

**The app doesn't ask "Was it still good?" after cooking.** A recipe uses several products, so one "No" wouldn't say which had gone off. We ask only when you use or remove a single product.

**Your own recipes get no taste prediction.** None of the invented people have rated them. They are ranked by their ingredients until you rate them yourself.

**Your data lives in one browser.** Clearing the browser data deletes it, so export a backup first.

Always follow the product label and check the food itself. An estimate from this app can't tell you that something is safe to eat.

## What changed

### V3

- Both models are new. V2 used a fixed table for expiry dates and a points formula for recipes.
- New inputs for the models: storage place, fridge temperature and star ratings.
- The app asks whether food was still good and learns when it wasn't.
- Six new vegan recipes.
- Fixed: V2 recommended recipes that used expired food.
- Fixed: "I cooked this" removed whole products, such as all six eggs. It now asks how much you used.
- Fixed: opening a sealed packet didn't change its expiry date.
- Fixed: unticking and ticking a shopping item added it to the fridge twice.
- Fixed: products the app didn't know were filed under Vegetables.
- Fixed: Greek search only worked with the right accents.

### V2

Four teams from our class tested V1, and V2 was built from their feedback. It added estimated expiry dates, saved data, editing and undo, the shopping list, your own recipes, the Greek version, the dark theme and offline use. The [feedback report](docs/v2-feedback-report.md) has the details. V1 is still available at the `v1.0` tag and V2 at `v2.0`.

## Files

| Path | What it is |
|---|---|
| `index.html`, `styles.css`, `script.js` | The app |
| `i18n.js` | English and Greek text |
| `models.js` | The trained models, written by `model/train.py` |
| `predict.js` | Runs the models in the browser |
| `model/` | Synthetic data, training scripts and checks |
| `sw.js`, `manifest.webmanifest` | Offline use and installing |
| `icons/`, `brand/` | Icons and logo |
| `docs/` | Feedback report and screenshot |
