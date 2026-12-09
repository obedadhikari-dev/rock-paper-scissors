function getComputerChoice() {
  const choice = Math.floor(Math.random() * 3);
  if (choice === 0) {
    return "rock";
  } else if (choice === 1) {
    return "paper";
  } else {
    return "scissor";
  }
}
function getUserChoice() {
  const choice = prompt("Enter rock, paper or scissor:");
  return choice;
}

function playGame() {
  let userScore = 0;
  let computerScore = 0;
  console.log("Best of Three Rock, Paper, Scissor: ");
  for (let i = 1; i <= 3; i++) {
    let computer_choice = getComputerChoice();
    let user_choice = getUserChoice();
    if (user_choice === null) {
      return;
    } else {
      user_choice = user_choice.trim().toLowerCase();
    }
    if (
      user_choice !== "rock" &&
      user_choice !== "paper" &&
      user_choice !== "scissor"
    ) {
      console.log("Invalid choice! Please enter rock, paper, or scissor.");
      i--;
      continue;
    }

    console.log("You choose: " + user_choice);
    console.log("Computer choose: " + computer_choice);

    if (computer_choice === user_choice) {
      console.log("Similar Choices, Try Again");
      i--;
      continue;
    }

    function playRound(computer_choice, user_choice) {
      if (computer_choice === "rock" && user_choice == "scissor") {
        console.log("Round Lost!");
        computerScore++;
      } else if (computer_choice === "scissor" && user_choice == "paper") {
        console.log("Round Lost!");
        computerScore++;
      } else if (computer_choice === "paper" && user_choice == "rock") {
        console.log("Round Lost!");
        computerScore++;
      } else if (computer_choice === "scissor" && user_choice == "rock") {
        console.log("Round Won!");
        userScore++;
      } else if (computer_choice === "paper" && user_choice == "scissor") {
        console.log("Round Won!");
        userScore++;
      } else if (computer_choice === "rock" && user_choice == "paper") {
        console.log("Round Won!");
        userScore++;
      }
    }
    playRound(computer_choice, user_choice);
  }
  console.log("Your Score: " + userScore);
  console.log("Computer Score: " + computerScore);
  if (userScore > computerScore) {
    console.log("Game Won!");
  } else {
    console.log("Game lost!");
  }
}

playGame();
