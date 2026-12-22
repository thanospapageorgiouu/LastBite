<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logo-lockup-dark.svg">
    <img src="brand/logo-lockup.svg" alt="LastBite" width="270">
  </picture>
</h1>

LastBite keeps track of the food in your fridge, predicts when each item will go off and suggests recipes that use it up in time. It is a university team project.

The app runs in the browser on a phone or computer, in English and Greek. It needs no account or server, and once installed it works offline.

![Three phone screens: the home page with what to use first, cooked rice that should be eaten by tomorrow, and a recipe with its star rating](docs/screenshot.png)

## Run it

Download the repository and open `index.html` in a browser. You can also serve the folder and go to http://localhost:8000:

```sh
python3 -m http.server
```

To install LastBite on a phone, you have to open it from an https address such as GitHub Pages, which is not turned on for this repository yet. On Android, use the Install button on the Profile page. On iPhone, tap Share and then Add to Home Screen.

## What it does

### Fridge

- Predicts an expiry date from the food, whether it is opened or cooked, where you keep it and how cold your fridge is. You can set your own date instead.
- Works out a new date when you open, freeze, thaw or cook something.
- Shows what to use first, with a warning for anything that has expired or will by tomorrow.
- Lets you edit a product, mark all or part of it as used, or remove it. You can undo using and removing.
- Estimates how much money you saved this month by using food in time.

### Recipes

- Has 24 recipes, many of them Greek and eight of them vegan, and you can add your own.
- Puts recipes that use food about to expire first. Expired food never counts as an ingredient.
- Predicts which recipes you will like once you have rated three.
- Takes the ingredients out of your fridge when you press "I cooked this", and puts any leftovers in with their own date. Missing ingredients can go on the shopping list, and ticking them there puts them in the fridge.

### Profile

- Hides recipes that don't fit your diet or allergies.
- Switches between English and Greek, and between light and dark.
- Saves a backup file that you can open on another device.

## The two models

We generated synthetic data and trained both models on it in Python. The app runs the trained models in the browser.

| | Expiry predictor | Recipe recommender |
|---|---|---|
| Method | Decision tree | k-nearest neighbours (k-NN), K = 15 |
| Data | [16,000 invented products](model/shelf_life.csv), 4,000 of them cooked | [3,935 ratings](model/ratings.csv) from 300 invented people |
| Input | Food, state (such as opened or cooked), storage place, fridge temperature | Your star ratings |
| Output | Days until the food goes off | The stars you would give a recipe |
| Average error on test data | 8.5 days | 0.78 stars after 3 ratings, 0.66 with all ratings |
| Baseline on the same data | 24.9 days (the fixed table from V2) | 0.89 stars (the recipe's average) |

The expiry errors in the table leave out cooked food, which V2 didn't know about. For cooked food the average error is 0.7 days in the fridge and 15.7 days in the freezer.

Because we invented the data, these scores only show how well the models learned our own assumptions. They say nothing about real food safety or real people's tastes.

### Expiry predictor

The tree asks yes/no questions, like the one we saw in class. The class example chose between two classes and used the Gini index. Ours predicts a number of days, so it picks its questions by squared error.

A date that is too late is worse than one that is too early, so we made the tree lean early. On the test data 13% of its dates were too late, against 30% for V2's table. Most of the improvement comes from knowing where the food is kept, which V2 never asked. For food in the fridge the gap is small: 6.2 days against 7.1.

Our first tree gave unopened feta 16 days, although the data assumed about 30. After we doubled the data and added one input, how long that food usually lasts in that place and state, feta got 32 days.

Leftovers follow published advice. Our data gives cooked food about 3 days in the fridge, the short end of the [3 to 4 days](https://food.unl.edu/article/leftover-food-safety/) the USDA recommends. Rice gets 1 day, because [Food Standards Scotland](https://www.foodstandards.gov.scot/consumers/food-safety/at-home/rice) says to eat it within 24 hours.

### Recipe recommender

This is the k-NN method from class. The app compares your ratings with those of the invented people, using match = 1 − (average star gap) ÷ 4. The 15 closest people vote on each recipe, and closer people count more. We tried ten values of K and kept the one with the lowest error on people held back from the comparison.

### Learning from real use

When you use or remove a product, the app asks "Was it still good?". If it went off early, the next estimate for the same food gets shorter. An answer never makes an estimate longer than the model's.

You can export your answers as a CSV file from the Profile page, and [`check_answers.py`](model/check_answers.py) compares them with the predictions. We don't retrain the tree on them yet, because "still good after 3 days" doesn't say how long the food would have lasted.

### Train them again

```sh
python3 -m venv .venv && .venv/bin/pip install -r model/requirements.txt
.venv/bin/python model/generate_data.py
.venv/bin/python model/train.py
node model/check.js
```

The last command checks that the browser gives the same predictions as Python, and that no cooked food gets more than 4 days in the fridge.

## Known issues

### Some product names are misread

The app looks for a food it knows inside the name, so "Cheese sandwich" counts as cheese. We tried looking only at the last word, but then "Chicken breast" was no longer chicken. A list of exceptions fixed common cases such as coconut milk, peanut butter and tomato sauce. Names that aren't on the list can still be misread.

### Leftovers are only as good as their name

When you save leftovers from a recipe, the app checks its ingredients, so spanakorizo gets 1 day because of the rice. If you type the dish in yourself, the app only has the name, and "Spanakorizo" gets 3 days.

Leftovers you saved in V3 keep their old date until you edit them and choose Cooked.

### The tree can contradict itself

Where it has few examples, the tree sometimes says food lasts longer in a warmer fridge. We tried forbidding that during training, but then it gave cheese 11 days in a cupboard instead of 0. Now the app also asks the tree about every colder temperature and takes the shortest answer. That makes the dates consistent, but the tree itself still has the problem.

### There is no "Was it still good?" after cooking

A recipe uses several products, so one "No" wouldn't say which had gone off. We ask only when you use or remove a single product.

### Your own recipes get no taste prediction

None of the invented people have rated them, so they are ranked by their ingredients until you rate them yourself.

### Your data lives in one browser

Clearing the browser data deletes it, so export a backup first.

> [!IMPORTANT]
> Always follow the product label and check the food itself. An estimate from this app can't tell you that something is safe to eat.

## What changed

### V3.1

This version fixes five problems we found in V3:

- Leftovers got the dates of dry food, so cooked rice was good for 401 days. There is now a Cooked state, and the app picks it when the name says "cooked" or "leftover". "I cooked this" can also save what is left of a recipe.
- Thawed or newly opened food could look expired, because the app still counted from the day you bought it.
- The days left didn't change if the app stayed open overnight.
- With LastBite open in two tabs, saving in one could undo what you did in the other.
- Dates in another year didn't show the year.

### V3

V2 used a fixed table for expiry dates and a points formula for recipes. V3 adds the two trained models, and asks for the storage place, fridge temperature and star ratings they need. It also learns from "Was it still good?" and has six new vegan recipes.

We fixed these problems from V2:

- Recipes that used expired food were recommended first.
- "I cooked this" removed whole products, such as all six eggs. It now asks how much you used.
- Opening a sealed packet didn't change its expiry date.
- Unticking and ticking a shopping item added it to the fridge twice.
- Products the app didn't know were filed under Vegetables.
- Greek search only worked with the right accents.

### V2

Five teams from our class tested V1, and we built V2 from their feedback. It added estimated expiry dates, saved data, editing and undo, the shopping list, your own recipes, the Greek version, the dark theme and offline use. The [feedback report](docs/v2-feedback-report.md) has the details.

The older versions are still available at the `v1.0`, `v2.0` and `v3.0` tags.
