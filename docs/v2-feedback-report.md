# LastBite V2: user feedback report

1 December 2026

## 1. How we collected feedback

Four teams from our class tried V1 of LastBite and answered a short set of questions about it. V1 was a static web prototype (HTML, CSS and JavaScript) that still used the old name, FreshMind. It is commit `5590e2c` in this repository.

We asked every team the same four questions:

1. Who do you think this app is for?
2. What did you try to do first?
3. Where did you hesitate, get stuck or give up?
4. What do you think should be added?

Team 3 also told us what they liked most and what they would change or remove. Team 4 sent one free-form answer, which we sorted under the same questions. All four teams wrote in Greek. Sections 2 to 5 are our English translations, and the appendix has their original text.

## 2. Team 1

Team 1 thought the app is for people who want to spend only a little time cooking and want to avoid wasting food. The first thing they did was look at the suggested recipes. They didn't hesitate or get stuck anywhere and said everything was very clear. They suggested adding a page for managing the account and personal details, such as changing your name or password.

## 3. Team 2

Team 2 thought the app is for people who cook at home, such as students and young couples, who buy food and often forget it in the fridge until it goes off. These people want to throw away less and find something to cook without much effort.

They started with "Use these first" on the home page and then pressed "See today's recipes". They opened "Creamy chicken & mushroom pasta" and after that tried to add one of their own products from "Add".

They got stuck in four places:

- "Add product" asked them to type how many days the product keeps. They expected the app to work this out, since that is supposed to be the smart part. The purchase date didn't seem to be used anywhere.
- They added "Chicken" and it didn't show up in any recipe, because the recipes expect exactly "Chicken breast".
- "View recipe" on the home page took them to the Recipes tab and opened the recipe below the list, so they had to scroll down to find it.
- In the fridge, ✕ deletes a product straight away with no confirmation or undo, and there is no way to edit a product.

They suggested:

- Predicting how many days each product keeps from its category, whether it has been opened and the purchase date, and letting the user correct the estimate.
- Matching ingredients more loosely ("Chicken" should count as "Chicken breast") and adding more recipes.
- An "I used it" button so that "Waste avoided" really changes. At the moment it always shows €18.40.
- Opening each recipe on its own screen or in a pop-up window.
- A README in the repo, and the same name for the repo and the app (LastBite or FreshMind).

They found the idea very useful and liked the clean design and the way the app goes from "what expires first" straight to a recipe.

## 4. Team 3

Team 3 thought the app is for people who cook at home and throw food away because they forget what's in the fridge or when it expires. They saw it as a good fit for students and young people living alone who want to save money.

They started on the home page with the products to "use first", opened a recipe to see what they could cook, and then tried to add their own product.

They got stuck in five places:

- Adding a product asks how many days are left before it spoils. They didn't know what to enter, and the purchase date they filled in made no difference.
- Opening a recipe from the home page moved them to another page (Recipes) and scrolled down, and at first they didn't know where they were.
- ✕ deletes a product immediately with no confirmation or undo. They hit it by accident once.
- Refreshing the page lost the products they had added.
- The name confused them: the repo is called LastBite, but the app says FreshMind.

They suggested:

- Estimating the days left automatically from the type of product and the date it was bought or opened. Even a simple table would help, for example opened milk = 3 days.
- An "I cooked this" button on each recipe that removes the ingredients you used from the fridge.
- A notification when something expires within 1 or 2 days.
- More recipes, or recipes that change with the products you add. At the moment it is always the same five.
- A Greek version, since the app is also meant for Greek users.

They liked:

- The idea, which they found useful and clear from the first screen.
- The "Use these first" list and the recipes marked "★ Uses priority ingredients". They called these the strongest part of the app.
- Seeing on each recipe which ingredients you have and which are missing.
- The clean, modern design, which also works on a phone with the bottom menu.
- The warning that dates are estimates and that you should check the label.

They would change:

- "Waste avoided €18.40", which never changes. It should either be calculated for real or say clearly that it is an example.
- The greeting, which says "Good morning, Alex" even in the evening. It should follow the time of day and ask for the user's name.
- The two names. The app should be called either LastBite or FreshMind.
- The way recipes open. They should open in a window on top of the current page instead of taking you to another screen.

## 5. Team 4

Team 4 described the idea as interesting and fairly original, since it tackles an everyday problem, food waste. They especially liked that the app combines shelf-life estimates with recipe suggestions that favour ingredients close to expiry. They found the interface simple, attractive and well organised, with nothing extra to confuse the user, and said they could see themselves using it every day.

They thought it is mainly for students, families and anyone who cooks at home and wants to organise their food better, save money and waste less. The first thing they would do is check which products are close to expiry and which recipes use them, and after that add a new product.

They expected users to struggle when adding a product, because you have to know yourself how many days it has left. They suggested the app make a first estimate, and they noted that a product can't be edited once it has been added.

They suggested:

- Phone notifications when a product is close to expiry.
- Editing products that are already in the fridge.
- An automatic shelf-life estimate based on the product's category and how it is stored.
- Adding products by scanning a barcode, so the user doesn't have to type everything in.
- Recipe filters for dietary preferences and allergies.
- A shopping list made from the ingredients a suggested recipe is missing.

They ended by saying the app has plenty of room to grow and could be useful in everyday life.

## 6. What came up most

Having to type the shelf life by hand was the most common complaint, raised by three of the four teams. Seven other points came from two teams each. Of the 16 points below, V2 handles 13 fully and 2 partly.

| Point raised | Team 1 | Team 2 | Team 3 | Team 4 | In V2 |
| --- | --- | --- | --- | --- | --- |
| Shelf life has to be typed by hand, and the purchase date is ignored |  | ✓ | ✓ | ✓ | Yes |
| Products can't be edited |  | ✓ |  | ✓ | Yes |
| ✕ deletes at once, with no confirmation or undo |  | ✓ | ✓ |  | Yes |
| "Waste avoided" is stuck at €18.40; add "I used it" or "I cooked this" |  | ✓ | ✓ |  | Yes |
| A recipe opens on another tab, below the list |  | ✓ | ✓ |  | Yes |
| The repo says LastBite and the app says FreshMind; no README |  | ✓ | ✓ |  | Yes |
| Only five recipes, always the same ones |  | ✓ | ✓ |  | Yes |
| Notify when something expires within 1 or 2 days |  |  | ✓ | ✓ | Partly |
| "Chicken" doesn't match "Chicken breast" |  | ✓ |  |  | Yes |
| Added products disappear on refresh |  |  | ✓ |  | Yes |
| The greeting is always "Good morning, Alex" |  |  | ✓ |  | Yes |
| Account page for changing name and password | ✓ |  |  |  | Partly |
| Recipe filters for diet and allergies |  |  |  | ✓ | Yes |
| Shopping list from a recipe's missing ingredients |  |  |  | ✓ | Yes |
| Greek version |  |  | ✓ |  | Yes |
| Add products by scanning a barcode |  |  |  | ✓ | No |

Going back through the code, we found two more problems that no team mentioned. Days left never count down: V1 stores a fixed number of days for each product, so something showing "1d left" still shows it a week later. And "Picked for your fridge" on the home page always shows the first three recipes in the list, whatever is in the fridge.

The teams agreed on what already works: the "Use these first" list, the ★ marker on recipes that use priority ingredients, the lists of ingredients you have and are missing, the bottom menu on phones and the food-safety warning. We left all of these as they were.

## 7. What we changed in V2

We started with the problems that stopped testers in the middle of a task and the points that more than one team raised. Then we added smaller features that build on those changes. After testing that build ourselves, we made LastBite a phone app first and a website second, and added the features in 7.14 to 7.19, which came from our own review.

### 7.1 Shelf life is estimated automatically (Teams 2, 3 and 4)

The Add form no longer asks how many days a product has left. You enter the name, the category, the storage state (unopened, opened or fresh produce) and the date you bought or opened it, and the app looks up a shelf life. It checks the name first, for common items such as opened milk (3 days) or raw chicken (2 days), and otherwise uses a default for the category and storage state. Before you save, the form shows the estimated expiry date and what it was based on, and you can change it.

Each product now stores an expiry date instead of a fixed number of days. Days left are worked out from today's date, so they count down, and a product shows "Expired" once its date has passed.

Three teams didn't know what to type here and expected the app to do it for them. We used a lookup table because we have no data to train a prediction model on, and with a table we can show where each estimate comes from. Labels and fridges vary, so the user can always override the estimate. This change also puts the purchase date to use and fixes the days that never counted down. The food-safety warning stays.

### 7.2 Data is saved between visits (Team 3)

The fridge, profile, shopping list and waste counter are now kept in the browser's local storage. On a first visit the app loads demo products dated from today, and the Profile page can reset them.

Without saving, the edits, the waste counter and the shopping list would all be lost on refresh. Local storage needs no server, so the app can stay a set of static files.

### 7.3 Products can be edited, and deletes can be undone (Teams 2, 3 and 4)

Each product in the fridge has an edit button that opens the Add form with its details filled in, and saving recalculates the expiry date unless you set your own. The ✕ button still removes a product straight away, but an "Undo" message stays on screen for about six seconds.

We chose undo over a confirmation pop-up. A pop-up slows down every deliberate delete, and people soon learn to click through it without reading. Undo covers the accidental tap Team 3 described and doesn't add a step. Since edits reuse the Add form, there is only one form to learn.

### 7.4 "Used", "I cooked this" and a working waste counter (Teams 2 and 3)

Each product gets a "Used" button, and each recipe gets an "I cooked this" button that removes the recipe's ingredients from the fridge, with undo. When you use something before it expires, the "Waste avoided" counter goes up by an average price for its category, such as €4 for meat and fish or €2 for dairy. The counter starts at €0.00, resets every month and is labelled as an estimate.

A number that never moves makes people doubt the rest of the app. Team 3 suggested labelling it as an example instead, but a working counter gives people a reason to use food in time. We use category averages because asking for a price on every product would mean more typing, and the teams wanted less.

### 7.5 Recipes open in a window (Teams 2 and 3)

A recipe now opens in a window on top of whatever screen you are on. You can close it with its button, the Esc key or a click outside it, and you are back where you started.

Both teams lost their place when V1 switched tabs and scrolled down. Team 2 suggested a separate screen or a window, and Team 3 asked for a window over the same page. We went with the window because it works the same from every screen and never moves you away from what you were looking at.

### 7.6 One name, LastBite, and a README (Teams 2 and 3)

The app is now called LastBite everywhere, from the browser tab to the logo. The repository has a README that explains what the app does, how to run it, what changed from V1 to V2 and what it can't do yet.

We kept LastBite because the repository and the links we had already shared use it, and renaming the repository would break them. The name also says what the app is for: eating food down to the last bite so it doesn't get thrown out.

### 7.7 More recipes, looser matching and real ranking (Teams 2 and 3, plus a problem we found)

The recipe list grows from 5 to 18, including Greek dishes such as strapatsada and Greek salad. Ingredients now match by keyword and ignore capitals and plurals, so "Chicken", "chicken thighs" and "Chicken breast" all count as chicken. "Picked for your fridge" on the home page uses the same ranking as the Recipes tab, with priority ingredients first.

With five fixed recipes and exact names, adding a product rarely changed the suggestions. That hid the main idea of the app, which is recipes that follow what's in your fridge. People also name the same food in different ways, so exact matching failed as soon as someone typed "Chicken".

### 7.8 Expiry alerts inside the app (Teams 3 and 4, partly)

The home page shows a banner listing anything that expires today or tomorrow or has already expired. The Fridge button in the menu shows how many items that is.

The banner appears every time you open the app. Section 8 explains why V2 doesn't send phone notifications.

### 7.9 A greeting that follows the time of day, and a profile page (Teams 1 and 3, partly)

The greeting now says good morning before 12:00, good afternoon until 18:00 and good evening after that. On a first visit the app asks for your name. A new Profile page, opened from the avatar, lets you change your name, set your diet and allergies, and reset your data. The avatar shows your initial.

Team 3 saw "Good morning" in the evening, and the hard-coded name made the app feel like a mock-up. The Profile page covers the part of Team 1's request that works without user accounts. Section 8 explains why passwords are left out.

### 7.10 Diet and allergy filters (Team 4)

Every recipe is tagged with the diets it suits (vegetarian, vegan) and the allergens it contains (dairy, eggs, gluten, nuts, fish). Recipes that clash with your profile are hidden, and a note says how many.

We were writing new recipes anyway, so tagging them cost little, and the filter stops the app from suggesting food you can't eat.

### 7.11 Shopping list (Team 4)

The recipe window has an "Add missing to shopping list" button, and a new List tab in the menu holds the list. You can tick items off, type in your own, or clear the whole list, and clearing it can be undone like a delete.

The recipe view already worked out which ingredients were missing, so this needed very little extra code.

### 7.12 A new look (not requested by the teams)

V2 also has a new visual design. The colours are now the cool white and blue of a fridge door instead of V1's green. The "Use these first" list looks like a sheet of paper stuck to the fridge, held up by souvenir magnets from different countries. The logo is a raviolo with a bite taken out of it, which also becomes the app icon. The menus, the fridge buttons, the diets and the allergies all have icons, so they are quicker to scan. Every button is large enough to tap easily on a phone, and the text colours meet the WCAG AA contrast level.

No team asked for this. We wanted LastBite to look more like its own app and less like a generic dashboard, but we kept the clean layout the teams liked. Everything they mentioned is still there and works the same way: the "Use these first" list, the ★ marker, the ingredient lists, the bottom menu and the food-safety warning.

### 7.13 A Greek version (Team 3)

The Profile page has a language setting with English and Ελληνικά. Everything on screen switches, including the 18 recipes, dates and prices, and the demo products load with Greek names. Greek product names count for the shelf-life estimate and the recipes, with accents and plural endings ignored, so "Ντομάτες" and "ντοματα" both count as tomato. On a first visit the app starts in Greek if the browser is set to Greek.

All four teams wrote to us in Greek, and Team 3 asked for a Greek version. We first left it out because the app's text was still changing. Once the V2 features were finished, the text was stable enough to translate. Products you have already added keep the names you typed, so switching language never changes what is in your fridge.

### 7.14 A phone app first (our own review)

Most people will use LastBite on a phone while standing at the fridge or in a shop, so we rebuilt the layout for phones first and widened it for computers afterwards. The menu at the bottom is now the main way around the app, and recipes, the "Used" question and the recipe form slide up from the bottom of the screen. LastBite can be added to the home screen, where it opens like an app and keeps working without an internet connection. It also has a dark theme that follows the phone's setting or can be chosen on the Profile page.

This needed no server. A web app can be installed from the browser with two small files: a manifest that gives its name and icon, and a service worker that keeps a copy of the app on the phone. The bottom menu was one of the things the teams liked, so we made the rest of the app work the same way.

### 7.15 Less typing when adding food (builds on 7.1)

The Add form now guesses the category from the name, so "Chicken" files itself under meat and fish and the waste counter uses the right value. You can still pick another category, and the app then leaves your choice alone. Ticking an item on the shopping list now puts it in the fridge as an unopened product bought today, with an estimated expiry date, and the message offers Undo.

Three teams wanted less typing. A wrong category also made the waste counter wrong, because "Chicken" under vegetables counted as €1.50 instead of €4.00. Linking the list to the fridge saves typing the same product twice.

### 7.16 Using part of a product (our own review)

The "Used" button now asks how much you used: about a quarter, half, three quarters or all of it. The fridge card then shows what is left, for example "½ left", and the waste counter adds only the share you used.

With V2 as first built, using half a carton of milk meant either removing it or doing nothing. Both made the fridge and the waste counter wrong. Quarters are rough on purpose, because nobody weighs their milk.

### 7.17 Your own recipes (builds on 7.7)

You can now add, edit and delete your own recipes on the Recipes screen. You give each one a name, a time, its main ingredients, anything else it needs, its steps, and the diets and allergens that apply. Your recipes are matched with the fridge and ranked in the same way as the built-in ones, and they carry a "Yours" label.

Teams 2 and 3 found five recipes too few. Eighteen is better, but no fixed list fits everyone, and students often cook the same few dishes from home.

### 7.18 Backup between devices (Team 1, partly)

The Profile page can export everything, meaning products, the shopping list, your recipes and your settings, as one file. On a phone the file goes to the share menu, so you can save it to your files or send it to yourself. Importing the file on another phone or computer brings all of it back after a confirmation, and the app checks that the file really is a LastBite backup.

Data still lives in one browser, as 8 explains. A backup file covers the most common need behind Team 1's account request, moving your data to a new phone, without a server or passwords.

### 7.19 Keyboard and screen reader fixes (our own review)

After you mark a product as used or remove it, the keyboard focus now moves to the same button on the next product instead of getting lost. Recipe windows put the focus on the recipe's name, so a screen reader reads it first. The forms show their own error messages under each field and move the focus to the first problem, instead of the browser's small pop-up bubbles.

We found these while checking the app against accessibility guidelines. They matter most to people who use a keyboard or a screen reader, but clear error messages help everyone.

## 8. Suggestions we didn't take

Three suggestions are not in V2, although simpler features partly cover all three. Each one would need a server or a much bigger build than a static prototype, so the README lists all three as future work.

Team 1 asked for a page to change the account name and password. V2 has no user accounts and no server, and all data stays in your own browser. A password screen would protect nothing, because anyone using that browser can read the stored data, so it would only give a false sense of security. Real accounts need a server that stores passwords safely and handles logins. The Profile page keeps the part that works locally, changing your name and preferences (7.9), and the backup file lets you move your data to another device by hand (7.18).

Teams 3 and 4 asked for phone notifications. For a notification to arrive while the app is closed, the browser needs a background script (a service worker), a server has to send the message, and the user has to grant permission. That is a lot of work for one feature, so V2 shows the same warning as a banner inside the app (7.8). Installing the app (7.14) brings this closer, since an installed web app can receive notifications, but a server would still have to send them.

Team 4 suggested adding products by scanning a barcode. That needs camera access and an outside product database. A barcode also identifies only the product. It says nothing about when you bought or opened it or when it expires, so scanning would save typing the name and little else. The automatic estimate in 7.1 already removes the field testers found hardest, and the guessed category (7.15) removes another.

We also left out three ideas of our own. Swiping a fridge card to remove it or mark it as used would feel natural on a phone, but every action would still need a visible button for people who cannot swipe, so we kept the buttons for now. Keeping two devices in step automatically would need a server, so the backup file does it by hand. Exact amounts in grams or pieces would make "Used" more precise, but they mean more typing, which is what the teams asked us to cut.

## Appendix: original responses in Greek

These are the teams' answers as they sent them. We changed only the layout.

### Team 1

Οι απαντήσεις μας:

**Who did you think this app is for?**

Η εφαρμογή απευθύνεται σε όσους θέλουν να αφιερώνουν λίγο χρόνο στο μαγείρεμα και θέλουν να αποφύγουν την σπατάλη φαγητού.

**What did you try to do first?**

Η πρώτη ενέργεια που πραγματοποιήσαμε ήταν να δούμε τις προτεινόμενες συνταγές.

**Where did you hesitate, get stuck, or give up?**

Δεν διστάσαμε πουθενά, ήταν όλα πολύ ξεκάθαρα.

**What do you think should be added?**

Θα προτείναμε σαν προσθήκη τη δημιουργία μιας σελίδας για διαχείρηση του λογαριασμού και των στοιχείων (όπως αλλαγή ονόματος, κωδικού κτλ.)

### Team 2

**1. Σε ποιους πιστεύετε ότι απευθύνεται η εφαρμογή;**

Σε όσους μαγειρεύουν στο σπίτι, όπως φοιτητές και νέα ζευγάρια, που αγοράζουν τρόφιμα και συχνά τα ξεχνάνε στο ψυγείο μέχρι να χαλάσουν. Θέλουν να πετάνε λιγότερα και να βρίσκουν εύκολα τι να μαγειρέψουν.

**2. Τι προσπαθήσατε να κάνετε πρώτο;**

Είδαμε το «Use these first» στην αρχική και μετά πατήσαμε «See today's recipes». Ανοίξαμε τη συνταγή «Creamy chicken & mushroom pasta» και μετά δοκιμάσαμε να προσθέσουμε δικό μας προϊόν από το «Add».

**3. Πού διστάσατε, κολλήσατε ή τα παρατήσατε;**

- Στο «Add product» μάς ζήτησε να γράψουμε μόνοι μας πόσες μέρες κρατάει το προϊόν. Περιμέναμε να το υπολογίζει η εφαρμογή, αφού αυτό είναι το «έξυπνο» κομμάτι της. Επίσης η ημερομηνία αγοράς δεν φαίνεται να χρησιμοποιείται κάπου.
- Προσθέσαμε «Chicken» και δεν εμφανίστηκε σε καμία συνταγή, γιατί οι συνταγές περιμένουν ακριβώς «Chicken breast».
- Πατώντας «View recipe» από την αρχική, μας μετέφερε στην καρτέλα Recipes και η συνταγή άνοιξε κάτω από τη λίστα, οπότε έπρεπε να σκρολάρουμε για να τη βρούμε.
- Στο ψυγείο το ✕ διαγράφει αμέσως το προϊόν, χωρίς επιβεβαίωση ή αναίρεση, και δεν υπάρχει τρόπος να το επεξεργαστούμε.

**4. Τι θα προσθέτατε ή θα αλλάζατε;**

- Αυτόματη πρόβλεψη των ημερών που κρατάει κάθε προϊόν (με βάση κατηγορία, αν είναι ανοιγμένο ή όχι και ημερομηνία αγοράς), με δυνατότητα διόρθωσης από τον χρήστη.
- Πιο «χαλαρό» ταίριασμα υλικών στις συνταγές (π.χ. «Chicken» = «Chicken breast») και περισσότερες συνταγές.
- Ένα κουμπί «Το χρησιμοποίησα», ώστε το «Waste avoided» να αλλάζει πραγματικά. Τώρα μένει πάντα €18.40.
- Η συνταγή να ανοίγει σε δική της οθόνη ή σε παράθυρο.
- Ένα README στο repo, και ίδιο όνομα σε repo και εφαρμογή (LastBite / FreshMind).

Συνολικά η ιδέα μάς φάνηκε πολύ χρήσιμη. Μας άρεσαν το καθαρό design και η σύνδεση «ό,τι λήγει πρώτο → συνταγή».

### Team 3

**1. Για ποιον πιστεύουμε ότι είναι αυτή η εφαρμογή;**

Για άτομα που μαγειρεύουν στο σπίτι και πετάνε φαγητό επειδή ξεχνούν τι έχουν στο ψυγείο ή πότε λήγει. Ταιριάζει ιδιαίτερα σε φοιτητές και νέους που μένουν μόνοι και θέλουν να γλιτώσουν χρήματα και να μη σπαταλούν τρόφιμα.

**2. Τι προσπαθήσαμε να κάνουμε πρώτα;**

Πρώτα κοιτάξαμε την αρχική σελίδα, με τα προϊόντα που «πρέπει να χρησιμοποιηθούν πρώτα». Μετά πατήσαμε σε μια συνταγή να δούμε τι μπορούμε να μαγειρέψουμε, και μετά δοκιμάσαμε να προσθέσουμε δικό μας προϊόν στο ψυγείο.

**3. Πού διστάσαμε, κολλήσαμε ή τα παρατήσαμε;**

- Στην προσθήκη προϊόντος μάς ζητάει να γράψουμε μόνοι μας πόσες μέρες μένουν μέχρι να χαλάσει. Δεν ξέραμε τι να βάλουμε, και η ημερομηνία αγοράς που συμπληρώνουμε δεν αλλάζει κάτι.
- Όταν πατάμε μια συνταγή από την αρχική, η εφαρμογή μάς πάει σε άλλη σελίδα (Recipes) και κατεβαίνει προς τα κάτω. Στην αρχή δεν καταλάβαμε πού βρεθήκαμε.
- Το ✕ σβήνει το προϊόν αμέσως, χωρίς επιβεβαίωση ή αναίρεση, και μια φορά το πατήσαμε κατά λάθος.
- Αν κάνουμε ανανέωση στη σελίδα, χάνονται τα προϊόντα που προσθέσαμε.
- Μπερδευτήκαμε με το όνομα. Το repo λέγεται LastBite αλλά η εφαρμογή γράφει FreshMind.

**4. Τι πιστεύουμε ότι πρέπει να προστεθεί**

- Αυτόματη εκτίμηση των ημερών που μένουν, με βάση το είδος του προϊόντος και την ημερομηνία αγοράς ή ανοίγματος. Ακόμα κι ένας απλός πίνακας θα βοηθούσε (π.χ. γάλα ανοιγμένο = 3 μέρες).
- Ένα κουμπί «Το μαγείρεψα» στη συνταγή, που να αφαιρεί αυτόματα από το ψυγείο τα υλικά που χρησιμοποιήθηκαν.
- Ειδοποίηση όταν κάτι λήγει σε 1–2 μέρες.
- Περισσότερες συνταγές, ή συνταγές που αλλάζουν ανάλογα με τα προϊόντα που προσθέτουμε. Τώρα είναι πάντα οι ίδιες 5.
- Ελληνική γλώσσα, αφού απευθύνεται και σε Έλληνες χρήστες.

**5. Τι μας άρεσε περισσότερο**

- Η ιδέα είναι πολύ χρήσιμη και ξεκάθαρη από την πρώτη οθόνη.
- Η λίστα «Use these first» και οι συνταγές που δείχνουν «★ Uses priority ingredients» είναι το πιο δυνατό σημείο της εφαρμογής.
- Στη συνταγή φαίνεται καθαρά τι υλικά έχουμε και τι λείπει.
- Ο σχεδιασμός είναι καθαρός και σύγχρονος, και δουλεύει και σε κινητό με το μενού κάτω.
- Είναι σωστή η προειδοποίηση ότι οι ημερομηνίες είναι εκτιμήσεις και πρέπει να ελέγχουμε την ετικέτα.

**6. Τι θα αλλάζαμε ή θα αφαιρούσαμε**

- Το «Waste avoided €18.40» μένει πάντα το ίδιο. Είτε να υπολογίζεται πραγματικά, είτε να γράφει ξεκάθαρα ότι είναι παράδειγμα.
- Το «Good morning, Alex» εμφανίζεται ακόμα και το βράδυ. Καλύτερα να αλλάζει ανάλογα με την ώρα και να ζητάει το όνομα του χρήστη.
- Να μπει ένα ενιαίο όνομα για την εφαρμογή, LastBite ή FreshMind.
- Η συνταγή να ανοίγει σε παράθυρο πάνω από την ίδια σελίδα, αντί να σε πηγαίνει σε άλλη οθόνη.

### Team 4

Η ιδέα της εφαρμογής μου φαίνεται αρκετά ενδιαφέρουσα και σχετικά πρωτότυπη, καθώς προσπαθεί να αντιμετωπίσει ένα καθημερινό πρόβλημα, αυτό της σπατάλης τροφίμων. Μου αρέσει ιδιαίτερα ο συνδυασμός της εκτίμησης της διάρκειας ζωής των τροφίμων με την πρόταση συνταγών βάσει των διαθέσιμων υλικών και κυρίως εκείνων που πλησιάζουν στη λήξη τους. Το περιβάλλον της εφαρμογής φαίνεται απλό, όμορφο και οργανωμένο, χωρίς περιττές πληροφορίες που θα μπορούσαν να μπερδέψουν τον χρήστη. Θεωρώ ότι είναι μια εφαρμογή που θα μπορούσα να χρησιμοποιήσω στην καθημερινότητά μου.

Θεωρώ ότι απευθύνεται κυρίως σε φοιτητές, οικογένειες και γενικότερα σε ανθρώπους που μαγειρεύουν στο σπίτι και θέλουν να οργανώνουν καλύτερα τα τρόφιμά τους, να εξοικονομούν χρήματα και να περιορίζουν τη σπατάλη τροφίμων.

Η πρώτη ενέργεια που θα ήθελα να κάνω είναι να δω ποια προϊόντα στο ψυγείο μου πλησιάζουν στη λήξη τους και ποιες συνταγές μπορώ να δημιουργήσω χρησιμοποιώντας αυτά τα προϊόντα. Στη συνέχεια, θα δοκίμαζα να προσθέσω ένα νέο προϊόν στο ψυγείο μου.

Ένα σημείο που θεωρώ ότι μπορεί να δυσκολέψει τον χρήστη είναι ότι κατά την προσθήκη ενός προϊόντος πρέπει να γνωρίζει ο ίδιος πόσες ημέρες απομένουν μέχρι τη λήξη του. Θα μπορούσε η εφαρμογή να κάνει αυτόματα μια αρχική εκτίμηση. Επίσης, θα μπορούσε να υπάρχει δυνατότητα επεξεργασίας ενός ήδη καταχωρισμένου προϊόντος.

Μπορείτε να προσθέσετε:

- Ειδοποιήσεις στο κινητό όταν κάποιο προϊόν πλησιάζει στη λήξη του.
- Δυνατότητα επεξεργασίας ήδη καταχωρισμένων προϊόντων.
- Αυτόματη εκτίμηση της διάρκειας ζωής ενός προϊόντος βάσει της κατηγορίας του και των συνθηκών αποθήκευσης.
- Προσθήκη προϊόντων μέσω σάρωσης barcode, ώστε να μη χρειάζεται ο χρήστης να συμπληρώνει όλα τα στοιχεία χειροκίνητα.
- Φίλτρα συνταγών ανάλογα με τις διατροφικές προτιμήσεις και τις αλλεργίες του χρήστη.
- Δυνατότητα δημιουργίας λίστας για το σούπερ μάρκετ με τα υλικά που λείπουν από μια προτεινόμενη συνταγή.

Συνολικά, θεωρώ ότι η εφαρμογή έχει αρκετές δυνατότητες εξέλιξης και μπορεί να προσφέρει πραγματική χρησιμότητα στην καθημερινότητα των χρηστών.
