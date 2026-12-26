import random
import re

LEVELS = {"easy": 50, "medium": 100, "hard": 500}


class Game:
    def __init__(self, level="medium"):
        self.max = LEVELS[level]
        self.secret = random.randint(1, self.max)
        self.attempts = 0
        self.won = False
        self.low, self.high = 1, self.max
        self.kind, self.message = "info", "Make your first guess."

    def say(self, kind, message):
        self.kind, self.message = kind, message

    def guess(self, text):
        if self.won:
            return
        text = text.strip()
        if not re.fullmatch(r"-?[0-9]+", text):
            return self.say("error", "Enter a whole number, like 7.")
        number = int(text)
        if not 1 <= number <= self.max:
            return self.say("error", f"Stay between 1 and {self.max}.")

        self.attempts += 1
        if number < self.secret:
            self.low = max(self.low, number + 1)
            self.say("hint", f"{number} is too low. The number is higher.")
        elif number > self.secret:
            self.high = min(self.high, number - 1)
            self.say("hint", f"{number} is too high. The number is lower.")
        else:
            self.won = True
            tries = "1 attempt" if self.attempts == 1 else f"{self.attempts} attempts"
            self.say("win", f"Correct! {number} is the number. You won in {tries}.")
