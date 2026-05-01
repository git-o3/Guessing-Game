import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const scoreHistory = [];

// logic for the guessing game
const difficulties = {
    1: { name: "Easy", chances: 10 },
    2: { name: "Medium", chances: 5 },
    3: { name: "Hard", chances: 3}
};

const startGame = () => {
    console.log("\n🎯 Welcome to the Number Guessing Game!");
    console.log("I'm thinking of a number between 1 and 100.");
    console.log("You have 5 chances to guess the correct number.\n");

    const secretNumber = Math.floor(Math.random() * 100) + 1;
     
    // using forEach to print the difficulty levels
    console.log("\nPlease select the difficulty level:");
    Object.keys(difficulties).forEach((key) => {
        const diff = difficulties[key];
        console.log(`${key}. ${diff.name} (${diff.chances} chances)`);
    })

    rl.question("\nEnter your choice: ", (choice) => {
        const difficulty = difficulties[choice];

        if (!difficulty) {
            console.log("🚫 Invalid choice. Please restart.")
            return rl.close();
        }

        console.log(`\nGreat! You've selected ${difficulty.name}. let's go!🚀`);

        runGameLoop(secretNumber, difficulty.chances, 1, difficulty.name);
    })
};

// game loop logic
const runGameLoop = (target, remaingChances, attempts, diffName) => {
    if (remaingChances === 0) {
        console.log(`\nGame Over! 💀 You ran out of chances buddy.
                     \nThe number was ${target}. Better luck next time!`);

        return askToplayAgain();
    }

    rl.question("\nEnter your guess: ", (input) => {
        const guess = parseInt(input);

      if (guess === target) {
          console.log(`\n🎉Congratulations!🥳 You guessed the correct number in ${attempts} attempts.`);

          scoreHistory.push({ attempts, difficulty: diffName });
          askToplayAgain();

      } else {
         const hint = guess > target ? "less than" : "greater than";
         console.log(`Incorrect! The number is ${hint} ${guess}.`)
         console.log(`Chances remaining: ${remaingChances - 1}`);

         // until the user runs out of chances or win
         runGameLoop(target, remaingChances - 1, attempts + 1, diffName);
      }
    });
}

const askToplayAgain = () => {
    rl.question("\nDo you want to play again? (y/n): ", (ans) => {
        if (ans.toLowerCase() === "y") {
            startGame();
        } else {
            console.log("\n--- 🏆 FINAL SCOREBOARD ---");
            
            if (scoreHistory.length === 0) {
                console.log("No games completed this session.");
            } else {
                
                scoreHistory.forEach((game, index) => {
                    console.log(`Game ${index + 1} (${game.difficulty}): ${game.attempts} attempts`);
                });
            }

            console.log("\nThanks for playing! Goodbye buddy. 👋");
            rl.close();
        }
    });
};

startGame();