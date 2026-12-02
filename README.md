# LastBite

LastBite is a small phone app that keeps track of the food in your fridge, estimates when each item will go off, and suggests recipes that use the most urgent ingredients first. The aim is simple: eat your food down to the last bite instead of throwing it away. It started as a university team project. It runs in the browser on any phone or computer, can be installed on your home screen, and works offline, with no account and no server.

## Features

- Add a product with its name, storage state and the date you bought or opened it. LastBite guesses the category, estimates the expiry date from a table of common foods, shows what the estimate is based on, and lets you set your own date instead. Dates read day/month/year, and the calendar won't offer a purchase date after today or an expiry date before today.
- See what to use first on the home page. A banner lists anything that expires today or tomorrow or has already expired, and the Fridge menu item shows how many there are.
- Edit products, mark all or part of them as used, or remove them. A message with an Undo button stays up for six seconds after each change.
- Browse 18 recipes, including Greek dishes, ranked by how many of their ingredients you have and how soon those expire. Ingredients match by keyword, so "Chicken", "chicken thighs" and "Chicken breast" all count as chicken.
- Open a recipe in a window over the current screen. From there you can mark it as cooked, which uses up its ingredients, or add the missing ones to your shopping list.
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

- Expiry dates are estimates from a simple table, not food-safety advice. Always follow the product label and check the food itself.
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
- `script.js`: the data, the estimates and everything the app does.
- `i18n.js`: the English and Greek text, including the Greek recipes.
- `manifest.webmanifest` and `sw.js`: what makes LastBite installable and lets it work offline.
- `icons/` and `brand/`: the app icons and the bitten raviolo logo.
- `docs/v2-feedback-report.md`: the classmate feedback and the V2 plan.
