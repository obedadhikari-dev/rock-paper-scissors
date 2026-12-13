const rpsChoice = document.querySelectorAll(".select-rps");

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

function playGame(user_choice) {
  let userScore = 0;
  let computerScore = 0;
  console.log("Best of Three Rock, Paper, Scissor: ");

  let computer_choice = getComputerChoice();
  console.log(user_choice);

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
  }

  console.log("You choose: " + user_choice);
  console.log("Computer choose: " + computer_choice);

  if (computer_choice === user_choice) {
    console.log("Similar Choices, Try Again");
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
  scoreCalc(userScore, computerScore);
}

function scoreCalc(userScore, computerScore) {
  console.log("Your Score: " + userScore);
  console.log("Computer Score: " + computerScore);
  if (userScore > computerScore && userScore !== 0 && computerScore !== 0) {
    console.log("Game Won!");
  } else {
    console.log("Game lost!");
  }
}

rpsChoice.forEach((btn) => {
  btn.addEventListener("click", () => {
    const userChoice = btn.dataset.choice;
    playGame(userChoice);
  });
});
