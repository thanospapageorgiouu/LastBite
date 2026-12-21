"""Compare the expiry model with real answers exported from the app (Profile, Export answers).

    python model/check_answers.py lastbite-answers-*.csv

An answer does not say how long the food would have lasted, only that it was or wasn't good after
some days. So it can prove an estimate wrong in two ways, and says nothing otherwise.
"""

import sys

import pandas as pd

if len(sys.argv) < 2:
    sys.exit(__doc__)
answers = pd.concat([pd.read_csv(file) for file in sys.argv[1:]])
good = answers.still_good.astype(str).str.lower() == "true"
answers["too_long"] = ~good & (answers.days <= answers.predicted_days)
answers["too_short"] = good & (answers.days > answers.predicted_days)

print(f"{len(answers)} answers")
print(f"went off within the predicted days (estimate too long): {answers.too_long.sum()}")
print(f"still good after the predicted days (estimate too short): {answers.too_short.sum()}")
wrong = answers[answers.too_long | answers.too_short]
if len(wrong):
    print("\nby food:")
    print(wrong.groupby(["food", "state", "place"])[["too_long", "too_short"]].sum().to_string())
