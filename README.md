# LastBite

LastBite is a small web app that keeps track of the food in your fridge, estimates when each item will go off, and suggests recipes that use the most urgent ingredients first. The aim is simple: eat your food down to the last bite instead of throwing it away. It started as a university team project and runs entirely in your browser, with no account and no server.

## Features

- Add a product with its name, category, storage state and the date you bought or opened it. LastBite estimates the expiry date from a table of common foods, shows what the estimate is based on, and lets you set your own date instead.
- See what to use first on the home page. A banner lists anything that expires today or tomorrow or has already expired, and the Fridge menu item shows how many there are.
- Edit products, mark them as used, or remove them. A message with an Undo button stays up for six seconds after each removal.
- Browse 18 recipes, including Greek dishes, ranked by how many of their ingredients you have and how soon those expire. Ingredients match by keyword, so "Chicken", "chicken thighs" and "Chicken breast" all count as chicken.
- Open a recipe in a window over the current screen. From there you can mark it as cooked, which uses up its ingredients, or add the missing ones to your shopping list.
- Keep a shopping list. Tick items off, add your own, or clear the list.
- Set your name, diet and allergies on the Profile page, opened from the avatar. Recipes that don't fit are hidden, and the app tells you how many.
- Use the app in English or Greek. The language setting is on the Profile page, and Greek product names such as "γάλα" or "ντομάτες" work for the estimates and the recipes.
- Watch the "Waste avoided" counter, an estimate of the money you saved this month by using food before it expired.

## How to run it

There is nothing to install or build. Clone or download this repository and open `index.html` in a browser.

You can also serve the folder and open it at http://localhost:8000:

```sh
python3 -m http.server
```

Because the app is just static files, it can be published with GitHub Pages, but Pages is not turned on for this repository yet.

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

The full feedback, what we changed and the suggestions we didn't take are in [docs/v2-feedback-report.md](docs/v2-feedback-report.md). V1 is still available at the `v1.0` tag.

## Limits

- Expiry dates are estimates from a simple table, not food-safety advice. Always follow the product label and check the food itself.
- Your data stays in this browser's local storage. It is not backed up or shared between devices, and clearing your browser data deletes it.
- "Waste avoided" uses an average value for each food category, not what you actually paid.

## Future work

- Adding products by scanning their barcode.
- Phone notifications when something is about to expire.
- User accounts, so your data can follow you between devices.

## Files

- `index.html`: the page and its screens.
- `styles.css`: the look and the layout for phones and desktops.
- `script.js`: the data, the estimates and everything the app does.
- `i18n.js`: the English and Greek text, including the Greek recipes.
- `docs/v2-feedback-report.md`: the classmate feedback and the V2 plan.
