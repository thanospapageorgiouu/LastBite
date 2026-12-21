# LastBite

LastBite is a small phone app that keeps track of the food in your fridge, estimates when each item will go off, and suggests recipes that use the most urgent ingredients first. The aim is simple: eat your food down to the last bite instead of throwing it away. It started as a university team project. It runs in the browser on any phone or computer, can be installed on your home screen, and works offline, with no account and no server.

## Features

- Add a product with its name, storage state, where you keep it and the date you bought or opened it. LastBite guesses the category (or asks you to check it when it does not know the product), predicts the expiry date with a trained decision tree, shows what the estimate is based on, and lets you set your own date instead. Your fridge temperature, set on the Profile page, counts too. Dates read day/month/year, and the calendar won't offer a purchase date after today or an expiry date before today.
- See what to use first on the home page. Expired food is never suggested for a recipe. A banner lists anything that expires today or tomorrow or has already expired, and the Fridge menu item shows how many there are.
- Rate recipes from 1 to 5 stars. The home page offers a few to start with. After three ratings, a k-NN recommender predicts how much you will like the others and mixes that with what expires soon.
- Edit products, mark all or part of them as used, or remove them. A message with an Undo button appears after each change. After you use or remove a product it also asks "Was it still good?".
- Browse 24 recipes, including Greek dishes and eight vegan ones, ranked by how many of their ingredients you have and how soon those expire. Ingredients match by keyword, so "Chicken", "chicken thighs" and "Chicken breast" all count as chicken.
- Open a recipe in a window over the current screen. From there you can mark it as cooked, which asks how much of each ingredient you used, or add the missing ones to your shopping list.
- Keep a shopping list. Add your own items, and tick an item when you buy it to move it into your fridge.
- Write your own recipes. They are matched with your fridge just like the built-in ones.
- Set your name, diet and allergies on the Profile page, opened from the avatar. Recipes that don't fit are hidden, and the app tells you how many.
- Use the app in English or Greek. The language setting is on the Profile page, and Greek product names such as "γάλα" or "ντομάτες" work for the estimates and the recipes.
- Watch the "Waste avoided" counter, an estimate of the money you saved this month by using food before it expired.
- Choose a light or dark look, or follow your phone's setting.
- Export a backup file and import it on another phone or computer.

## How to run it

There is nothing to install or build. Clone or download this repository and open `index.html` in a browser.

You can also serve the folder and open it at http://localhost:8000:

```sh
python3 -m http.server
```

Because the app is just static files, it can be published with GitHub Pages, but Pages is not turned on for this repository yet.

### Install it on your phone

Open LastBite from an https address (for example GitHub Pages) on your phone. On Android, use the Install button on the Profile page or the browser's Install app menu. On iPhone, tap Share and then Add to Home Screen. The installed app opens without the browser bars and keeps working offline. Installing and offline use need https or localhost, so they do not work when you open `index.html` straight from your files.

## The two models

Both models are trained on synthetic data in Python and then run inside the browser, so the app still needs no server.

| | Expiry predictor | Recipe recommender |
|---|---|---|
| Method | Decision tree (CART, regression) | k-nearest neighbours, K = 15 |
| Synthetic data | `model/shelf_life.csv`, 12,000 products | `model/ratings.csv`, 3,935 ratings from 300 invented people |
| Looks at | Food, state, storage place, fridge temperature | Your star ratings |
| Predicts | Days until the food goes off | Stars you would give a recipe |
| Error on unseen test data | 8.5 days on average | 0.78 stars with 3 ratings, 0.66 with all of a person's other ratings |
| Simple baseline, same data | 24.9 days (V2's table) | 0.89 stars (each recipe's average) |

**Expiry predictor.** The tree splits by squared error instead of Gini, because it predicts a number and not a class. Each leaf answers with the lower quartile of its products, so estimates lean early: 14% were too long on the test data, against 30% for V2's table. V2 did not know where food was kept, which explains most of the gap. For food in the fridge alone the errors are 6.2 days and 7.1 days. The averages are in days, so long-lasting foods such as rice and frozen food dominate them.

We improved the first version of the tree, which gave unopened feta 16 days instead of about 30. Doubling the data and adding one input, how long the food usually lasts in that place and state, lowered its loss on the same test products from 0.060 to 0.052 and brought feta to 32 days.

**Recipe recommender.** Two people are compared on the recipes both have rated: match = 1 − (average star gap) ÷ 4. The 15 closest people vote on each recipe, and closer people count more. K was chosen on validation people the model had not seen. k-NN has no other training step: it keeps the ratings and compares you with them.

**What these numbers don't show.** We invented the data, so the scores only say how well the models learned our own assumptions. They say nothing about real food safety or real people's tastes.

**Collecting real data.** The app asks "Was it still good?" when you use or remove a product. The answers stay on the device. If something went off early, the app shortens its next estimate for the same food kept the same way. It never makes an estimate longer because of an answer, to stay on the safe side. You can export the answers from the Profile page as a CSV file. It leaves out the product names you typed, and `model/check_answers.py` compares it with the model's predictions. The tree is not retrained on these answers yet: "still good after 3 days" doesn't say how long the food would have lasted, so they can't simply be added to the training data.

To regenerate the data, train again and check that the browser gives the same predictions as Python:

```sh
python3 -m venv .venv && .venv/bin/pip install -r model/requirements.txt
.venv/bin/python model/generate_data.py
.venv/bin/python model/train.py
node model/check.js
```

## What changed from V2 to V3

- The two models above replace the fixed shelf-life table and extend the recipe ranking. To feed them, the app now asks where you keep each product, has a fridge temperature setting and lets you rate recipes.
- The home page asks new users to rate three recipes, so the recommender can start.
- A product the app doesn't know goes under Other with a note to check the category. V2 filed it under Vegetables without saying so.
- The app asks "Was it still good?", learns from early spoilage and can export the answers.
- Six new vegan recipes, so there are 24 recipes and eight of them are vegan. Before, vegans had too few recipes to rate and got no suggestions.
- Expired food no longer counts as a priority ingredient. V2 pushed recipes that used it to the top.
- "I cooked this" asks how much you used. V2 removed the whole product, for example all six eggs.
- Using part of a sealed packet marks it as opened and shortens its expiry date.
- Unticking an item on the shopping list takes the product back out of the fridge, so ticking it again no longer adds a duplicate. An item you bought before can go back on the list.
- Fridge search ignores accents, so "ντοματες" finds "Ντομάτες". There is a filter for expired products.

## Known issues

- **Some product names are misread.** The app looks for a known food word in the name, so "Coconut milk" is treated as milk and "Peanut butter" as butter. We tried counting only the last word of the name. It did not fix those two, and it stopped "Chicken breast" and "Mushrooms, sliced" from being recognised, so we kept the simple rule. You can correct the expiry date by hand, but recipes will still count the product as that ingredient.
- **The tree can contradict itself.** Its answers are noisy where it has few examples, so on its own it sometimes says that a warmer fridge keeps food longer. We first tried forcing the right order during training, but that gave cheese in a cupboard 11 days instead of 0. We now take the shortest answer over all cooler temperatures. This hides the problem and keeps mistakes on the cautious side, but the noise in the tree is still there.
- **The app doesn't ask "Was it still good?" after you cook.** A recipe uses several products at once, so a single "No" would not say which one had gone off. We left the question out there and ask only when you use or remove one product. It also skips products whose storage changed along the way, for example from the fridge to the freezer.
- **The recommender can't predict your own recipes.** Nobody in the synthetic data has rated them, so there are no neighbours to ask. They get a neutral score until you rate them yourself.

## What changed from V1 to V2

Four teams from our class tested V1 and told us what confused them and what they missed. V2 is built from that feedback:

- The shelf life is estimated automatically instead of typed by hand, and the days left now count down.
- Your products, profile, shopping list and savings are saved in the browser, so nothing is lost on refresh.
- Products can be edited, and removals can be undone.
- "Used" and "I cooked this" buttons drive a real waste counter instead of a fixed number.
- Recipes open in a window, there are 18 instead of 5, and the home page uses the same ranking as the Recipes screen.
- New expiry alerts, a greeting that follows the time of day, a Profile page with diet and allergy filters, and a shopping list.
- One name everywhere, LastBite, and a new look with scannable icons that keeps everything the testers liked.
- A Greek version of the whole app.
- A phone app first: an installable app that works offline, with a dark theme.
- A guessed category, partial use, a shopping list linked to the fridge, your own recipes and a backup file.
- Better support for keyboards and screen readers, with clear error messages in the forms.

The full feedback, what we changed and the suggestions we didn't take are in [docs/v2-feedback-report.md](docs/v2-feedback-report.md). V1 is still available at the `v1.0` tag.

## Limits

- Expiry dates are estimates from a model trained on made-up data, not food-safety advice. Always follow the product label and check the food itself.
- Your data stays in this browser's local storage. It is not backed up or shared between devices, and clearing your browser data deletes it.
- "Waste avoided" uses an average value for each food category, not what you actually paid.

## Future work

- Adding products by scanning their barcode.
- Phone notifications when something is about to expire.
- User accounts, so your data stays in step between devices without a backup file.
- Swipe gestures on fridge cards, next to the buttons.

## Files

- `index.html`: the page and its screens.
- `styles.css`: the look and the layout for phones and desktops.
- `script.js`: the recipes and everything the app does.
- `models.js`: the two trained models, written by `model/train.py`.
- `predict.js`: runs the models in the browser.
- `model/`: the synthetic data, the scripts that generate it and train the models, and the check against Python.
- `i18n.js`: the English and Greek text, including the Greek recipes.
- `manifest.webmanifest` and `sw.js`: what makes LastBite installable and lets it work offline.
- `icons/` and `brand/`: the app icons and the bitten raviolo logo.
- `docs/v2-feedback-report.md`: the classmate feedback and the V2 plan.
