const rpsChoice = document.querySelectorAll(".select-rps");
let computerChoiceUi = document.querySelector(".computer-ui-choice");
let userChoiceUi = document.querySelector(".user-ui-choice");
let computerScoreUi = document.querySelector(".computer-score");
let userScoreUi = document.querySelector(".user-score");
let userScore = 0;
let computerScore = 0;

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
  let computer_choice = getComputerChoice();

  computerChoiceUi.innerHTML = `<img src="${computer_choice}.svg">`;
  userChoiceUi.innerHTML = `<img src="${user_choice}.svg">`;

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
    } else {
      console.log("Similar Choices, Try Again");
    }
  }
  playRound(computer_choice, user_choice);
}

function liveScoreCalc(userScore, computerScore) {
  console.log("Your Score: " + userScore);
  userScoreUi.innerHTML = userScore;
  console.log("Computer Score: " + computerScore);
  computerScoreUi.innerHTML = computerScore;
}

rpsChoice.forEach((btn) => {
  btn.addEventListener("click", () => {
    const userChoice = btn.dataset.choice;
    playGame(userChoice);
    liveScoreCalc(userScore, computerScore);
  });
});
