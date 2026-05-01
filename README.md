# Number Guessing Game 🎯

A fun interactive number guessing game that runs in your terminal. Pick a difficulty, guess the secret number, and see how few attempts it takes you to win.

Project URL: https://roadmap.sh/projects/number-guessing-game

## Getting Started

No installation needed. 

Just clone the repo:

```bash
git clone https://github.com/git-o3/Guessing-Game.git
cd guessingGame.js

```bash
node guessingGame.js
```

## How to Play

When you start the game, you'll be greeted with:

```
🎯 Welcome to the Number Guessing Game!
I'm thinking of a number between 1 and 100.

Please select the difficulty level:
1. Easy (10 chances)
2. Medium (5 chances)
3. Hard (3 chances)
```

1. Pick a difficulty by entering `1`, `2`, or `3`
2. Start guessing — enter any number between 1 and 100
3. After each guess the game tells you if the secret number is higher or lower
4. Keep guessing until you get it right or run out of chances
5. At the end of each round, choose to play again or see your scoreboard

## Difficulty Levels

| Level | Chances |
|---|---|
| Easy | 10 |
| Medium | 5 |
| Hard | 3 |

The secret number is randomly generated between 1 and 100 at the start of every round.

## Features

- **Three difficulty levels** — pick Easy for a relaxed game or Hard if you're feeling confident
- **Live hints** — after every wrong guess the game tells you whether to guess higher or lower, and shows how many chances you have left
- **Session scoreboard** — every completed game is tracked. When you quit, the game prints a full scoreboard showing how many attempts each round took and which difficulty you played on
- **Play again loop** — no need to restart the program between rounds; just hit `y` to jump straight into a new game

## Example Round

```
Enter your choice: 2

Great! You've selected Medium. Let's go! 🚀

Enter your guess: 50
Incorrect! The number is greater than 50.
Chances remaining: 4

Enter your guess: 75
Incorrect! The number is less than 75.
Chances remaining: 3

Enter your guess: 63
🎉 Congratulations! 🥳 You guessed the correct number in 3 attempts.

Do you want to play again? (y/n): n

--- 🏆 FINAL SCOREBOARD ---
Game 1 (Medium): 3 attempts

Thanks for playing! Goodbye buddy. 👋
```

## How State is Managed

The game uses a few simple but effective patterns to keep track of everything:

**Score history** is stored in a `scoreHistory` array that lives for the entire session. Every time you win a round, your attempt count and difficulty are pushed into this array. When you quit, the array is printed as your scoreboard.

**Game state** — the secret number, remaining chances, and attempt count — is passed directly through function arguments rather than stored in global variables. Each call to `runGameLoop` carries the current state forward, which keeps the logic clean and predictable.

**The game loop** is handled recursively. Instead of a `while` loop, `runGameLoop` calls itself after each wrong guess with updated values for remaining chances and attempt count. This works naturally with Node's async `readline` input, where a traditional loop would block.

## Requirements

- Node.js v18+

## License

MIT