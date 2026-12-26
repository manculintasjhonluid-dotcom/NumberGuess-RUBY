from pyscript import document, when

from game import Game


def el(name):
    return document.getElementById(name)


def show():
    el("max").textContent = str(game.max)
    el("lo").textContent = str(game.low)
    el("hi").textContent = str(game.high)
    el("n").textContent = str(game.attempts)
    el("msg").textContent = game.message
    el("msg").className = "feedback " + game.kind
    el("bar").style.left = f"{(game.low - 1) * 100 / game.max}%"
    el("bar").style.width = f"{(game.high - game.low + 1) * 100 / game.max}%"
    el("form").hidden = game.won
    el("again").hidden = not game.won


def new_game():
    global game
    game = Game(el("level").value)
    el("guess").value = ""
    show()


# One handler per button: PyScript can't stack two @when on one function
@when("click", "#new")
def click_new(event):
    new_game()


@when("click", "#again")
def click_again(event):
    new_game()


@when("submit", "#form")
def submit(event):
    event.preventDefault()
    game.guess(el("guess").value)
    el("guess").value = ""
    show()


new_game()
el("play").disabled = False
el("new").disabled = False
