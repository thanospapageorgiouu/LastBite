# LastBite V2 user feedback report

1 December 2026

## 1. How we collected feedback

Four teams from our class tried the first version of LastBite. They saw it under its original name, FreshMind. The prototype was built in HTML, CSS and JavaScript, and you can find it at commit `5590e2c`.

We asked each team four questions.

1. Who do you think this app is for?
2. What did you try to do first?
3. Where did you hesitate, get stuck or give up?
4. What do you think should be added?

Team 3 also told us what they liked most and what they would change or remove. Team 4 wrote one response covering all four questions. Everyone replied in Greek. Our English summaries are in sections 2 to 5, and the original replies are in the appendix.

## 2. Team 1

Team 1 went straight to the suggested recipes. They thought the app would suit people who want to cook quickly and waste less food. They said the app was clear and got through it without getting stuck. Their suggestion was an account page where people could change their name or password.

## 3. Team 2

Team 2 pictured students and young couples who cook at home. They could use the app to find something to make with the food they might otherwise forget in the fridge.

They started with "Use these first" on the home page, tapped "See today's recipes" and opened "Creamy chicken & mushroom pasta". Then they tried adding a product of their own.

They ran into four problems.

- "Add product" asked how many days the product would keep. They expected the app to work that out and couldn't see what it did with the purchase date.
- They added "Chicken", but the recipes looked for the exact name "Chicken breast".
- "View recipe" on the home page took them to the Recipes tab and opened the recipe below the list, so they had to scroll down to find it.
- In the fridge, ✕ deleted a product straight away. There was no confirmation, undo or way to edit a product.

They suggested a few ways to fix this.

- Estimate shelf life from the category, whether the product is open and when it was bought. Let the user correct the estimate.
- Accept more than one name for an ingredient and add more recipes.
- Add an "I used it" button so the "Waste avoided" figure changes. In V1 it always showed €18.40.
- Open each recipe on its own screen or in a pop-up window.
- Add a README and pick one name for the app and repo, either LastBite or FreshMind.

They found the idea very useful and liked the clean design and the way the app goes from "what expires first" straight to a recipe.

## 4. Team 3

Team 3 also saw a use for the app among people who cook at home and forget what's in the fridge or when it expires. They mentioned students and young people living alone who want to save money.

They checked what to use first, opened a recipe and tried adding a product.

Five things tripped them up.

- They didn't know how many days to enter when adding a product. The date they had filled in made no difference.
- Opening a recipe from the home page jumped to the Recipes tab and scrolled down. For a moment they didn't know where they were.
- They tapped ✕ by accident and lost a product. There was no confirmation or undo.
- Refreshing the page lost the products they had added.
- Seeing LastBite on the repo and FreshMind in the app confused them.

They suggested:

- Estimating the days left from the type of product and the date it was bought or opened. A simple table would do, with a rule like three days for opened milk.
- An "I cooked this" button on each recipe that removes the ingredients you used from the fridge.
- A notification when something expires within 1 or 2 days.
- More recipes, or suggestions that change as you add products. V1 always showed the same five.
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

Team 4 found the idea fairly original. They liked that the app uses shelf-life estimates to suggest recipes for ingredients close to expiry. The screens looked good and were easy to follow. They could see themselves using the app every day.

They had students, families and other home cooks in mind, especially people who want to keep track of their food, save money and waste less. They would first check what was close to expiring and what they could cook with it. Then they would add a product.

They expected people to get stuck guessing how many days a product had left. They also noticed that once you added a product, there was no way to edit it.

They suggested:

- Phone notifications when a product is close to expiry.
- Editing products that are already in the fridge.
- An automatic shelf-life estimate based on the product's category and how it is stored.
- Adding products by scanning a barcode, so the user doesn't have to type everything in.
- Recipe filters for dietary preferences and allergies.
- A shopping list made from the ingredients a suggested recipe is missing.

## 6. What came up most

Three of the four teams got stuck on the same field. They were asked to guess how long their food would keep. Seven other points came up twice. Of the 16 points in the table, V2 covers 13 in full and two in part.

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

We found two more problems when we went back through the V1 code. A product marked "1d left" still showed the same thing a week later because the app saved a fixed number of days. "Picked for your fridge" always showed the first three recipes, whatever you had in the fridge.

The feedback also helped us decide what to carry into V2. "Use these first", the ★ marker, the ingredient lists, the bottom menu and the reminder to check the food label all stayed.

## 7. What we changed in V2

We started with the problems that stopped people in the middle of a task or came up in more than one reply. When we tried that build ourselves, we decided to design for the phone first. Sections 7.14 to 7.19 cover that second round of changes.

### 7.1 Shelf life is estimated automatically (Teams 2, 3 and 4)

When you add food, LastBite estimates its expiry date from the name, category, storage state (unopened, opened or fresh produce) and the date you bought or opened it. The app looks up common foods by name. Unopened chicken gets two days and opened milk gets three. If the name doesn't match, it uses the usual shelf life for that category and storage state. The form shows where the estimate came from and lets you change the date before saving.

We had no data to train a prediction model, and a lookup table lets us explain each estimate. LastBite saves the expiry date, counts down to it and shows "Expired" after it passes. The on-screen warning asks you to check the food label.

### 7.2 Data is saved between visits (Team 3)

Refreshing the page now keeps your fridge, profile, shopping list and waste counter. The browser stores them locally, so the app can run from a set of static files. On your first visit, LastBite fills the fridge with demo products dated from that day. You can restore them from Profile.

### 7.3 Products can be edited, and deletes can be undone (Teams 2, 3 and 4)

The edit button reopens the Add form with the product's details filled in. LastBite recalculates the estimate when you save and keeps any expiry date you entered yourself.

After you remove a product with ✕, you have about six seconds to tap "Undo". That gives people a way to recover from the accidental tap Team 3 described, and a deliberate delete still takes one tap.

### 7.4 "Used", "I cooked this" and a working waste counter (Teams 2 and 3)

Tap "Used" on a product to record what you used. On a recipe, "I cooked this" removes one matching product for each ingredient you have, using the product with the earliest expiry date. Both actions offer undo.

"Waste avoided" starts at €0.00 and resets each month. When you use food before its expiry date passes, the counter adds an estimate based on its category, such as €4 for meat and fish or €2 for dairy. Using category values saves you from having to enter a price for every item.

### 7.5 Recipes open in a window (Teams 2 and 3)

Teams 2 and 3 lost their place when V1 switched tabs and scrolled down to the recipe. A recipe now opens over the page you were on. You can close it with the close button, the Esc key or a tap outside the window, and carry on where you left off.

### 7.6 One name, LastBite, and a README (Teams 2 and 3)

We already called the repo LastBite and had shared links under that name, so we used it in the app too. We added a README with setup instructions, a summary of the V2 changes and the app's current limits.

### 7.7 More recipes and better ingredient matching (Teams 2 and 3, plus a problem we found)

We went from five recipes to 18, including strapatsada and Greek salad. The app matches ingredients by keyword and ignores capitals and plurals. That means "Chicken", "chicken thighs" and "Chicken breast" all count as chicken. Home and Recipes now rank dishes the same way, putting the ones that use priority ingredients first.

### 7.8 Expiry alerts inside the app (Teams 3 and 4, partly)

When you open the app, the home page lists products that expire today, expire tomorrow or have already expired. The Fridge button shows the count. Section 8 covers the request for phone notifications.

### 7.9 A greeting that follows the time of day, and a profile page (Teams 1 and 3, partly)

The first time you open LastBite, it asks what to call you. The greeting uses that name and changes from good morning to good afternoon at 12:00, then to good evening at 18:00. Tap the avatar, which shows your initial, to change your name, set dietary preferences and allergies or reset the demo data. Profile covers the local settings Team 1 asked for. Section 8 covers accounts and passwords.

### 7.10 Diet and allergy filters (Team 4)

We tagged the recipes for vegetarian and vegan diets and for five allergens (dairy, eggs, gluten, nuts and fish). The app hides recipes whose tags conflict with your profile and tells you how many it hid.

### 7.11 Shopping list (Team 4)

The recipe already showed which ingredients you were missing. Now "Add missing to shopping list" copies them to the List tab. You can add your own items, tick them off or clear the list. Clearing it offers undo.

### 7.12 A new look (our own review)

We kept the layout the teams liked and used the fridge itself for the design. In the light theme, the colours are cool white and blue. "Use these first" looks like a paper note held up by souvenir magnets, including a Greek temple and Mount Fuji. The logo and app icon are a raviolo with a bite taken out of it.

We added icons to the menus, fridge buttons and diet and allergy labels. We sized the controls for tapping on a phone and used WCAG AA as our target for text contrast.

### 7.13 A Greek version (Team 3)

Team 3 asked for Greek, so we added English and Ελληνικά to the language setting in Profile once the V2 wording had settled. The setting changes the 18 built-in recipes, dates and prices as well as the interface. On a first visit, LastBite follows the browser's language. If it is Greek, the demo products appear with Greek names too.

Greek names work for shelf-life estimates and recipe matching. For example, "Ντομάτες" and "ντοματα" both count as tomato. Products you add keep the names you typed when you switch languages.

### 7.14 A phone app first (our own review)

We designed around two places we expect people to use LastBite, at the fridge and in the shop. On a phone, the bottom menu stays within reach, and recipes, the "Used" options and the recipe form open from the bottom of the screen. The layout widens on desktop. The app can follow the device's theme, or you can switch between light and dark in Profile.

On supported browsers, you can add LastBite to your home screen. A manifest gives it the name and icon you see on the phone. A service worker saves a copy after an online visit so the app can open offline. The website and installed app run from the same files.

### 7.15 Less typing when adding food (builds on 7.1)

The Add form suggests a category when you type a name. For "Chicken", it selects meat and fish, so the waste counter uses €4.00 for a whole item. If you choose a different category, the form keeps your choice.

Ticking an item off the shopping list also saves typing it again. LastBite adds it to the fridge as unopened and bought today, estimates its expiry date and offers "Undo".

Dates on the form read day, month and year (05/12/2026) in both languages, and you pick them from the phone's calendar. The calendar greys out days that make no sense: a purchase date after today or an expiry date before today. An estimate can still fall in the past, for example for chicken bought five days ago, so the app can warn you that it has probably gone off.

### 7.16 Using part of a product (our own review)

In our first V2 build, using half a carton of milk meant either removing the whole carton or leaving it as it was. Now you can mark a quarter, half, three quarters or all of a product as used. The card can show "½ left", and the counter adds only the value of the half you used. Quarters let you make a quick estimate without measuring.

### 7.17 Your own recipes (builds on 7.7)

The Recipes tab lets you add the dishes you cook at home. Enter a name, the cooking time, ingredients and extras, the steps and any diet or allergen tags. The app marks the recipe "Yours" and ranks it alongside the built-in ones based on what's in your fridge. You can edit or remove it from the recipe window.

### 7.18 Backup between devices (Team 1, partly)

You can move your LastBite data to another device with a backup file from Profile. It includes your fridge, shopping list, recipes, settings and waste counter. Supported phones open the share menu so you can save the file or send it to yourself. On the other device, LastBite checks the file and asks you to confirm before replacing the local data.

### 7.19 Keyboard and screen reader fixes (our own review)

After you remove or use up a product, keyboard focus goes to the matching button on a neighbouring card when there is one. When you open a recipe, focus goes to the title so a screen reader can announce it. Forms show errors below the relevant fields and move focus to the first one that needs fixing.

## 8. Suggestions we didn't take

The README lists three suggestions for future versions.

Team 1 asked to change their name and password from an account page. Profile lets you change your name and preferences (7.9), and a backup file transfers them if you change devices (7.18). V2 keeps your data in the browser. Accounts would require a service to handle logins and store credentials securely.

Teams 3 and 4 asked for phone notifications. We added an expiry banner that appears inside the app (7.8). To get a push notification while the app is closed, you'd need to grant permission and a server would need to send the message to the service worker.

Team 4 suggested scanning barcodes. That would need camera access and a product database. The barcode could tell us the product name. We'd still need the date it was bought or opened to make an expiry estimate, so we started with the automatic estimate (7.1) and the category suggestion (7.15).

We considered swiping fridge cards to remove them or mark food as used. Since those actions need visible buttons for people who can't swipe, we kept the buttons. Automatic sync would need a server, so for now you can move data with a backup file. We also considered tracking grams or individual pieces. That would be more precise, but the teams had asked for less typing.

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
