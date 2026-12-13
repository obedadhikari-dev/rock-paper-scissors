const rpsChoice = document.querySelectorAll(".select-rps");
let computerChoiceUi = document.querySelector(".computer-ui-choice");
let userChoiceUi = document.querySelector(".user-ui-choice");
let computerScoreUi = document.querySelector(".computer-score");
let userScoreUi = document.querySelector(".user-score");
let displayCompChoice = document.querySelector(".computer-choice");
let displayUserChoice = document.querySelector(".user-choice");
let gameStatus = document.querySelector(".game-status");
let userScore = 0;
let computerScore = 0;
let gameState = null;
let isCountingDown = false;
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
  displayCompChoice.innerHTML = computer_choice.toUpperCase();
  displayUserChoice.innerHTML = user_choice.toUpperCase();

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
      gameState = "Lost";
      computerScore++;
    } else if (computer_choice === "scissor" && user_choice == "paper") {
      gameState = "Lost";
      computerScore++;
    } else if (computer_choice === "paper" && user_choice == "rock") {
      gameState = "Lost";
      computerScore++;
    } else if (computer_choice === "scissor" && user_choice == "rock") {
      gameState = "Win";
      userScore++;
    } else if (computer_choice === "paper" && user_choice == "scissor") {
      gameState = "Win";
      userScore++;
    } else if (computer_choice === "rock" && user_choice == "paper") {
      gameState = "Win";
      userScore++;
    } else {
      gameState = "Draw";
    }
  }
  console.log(gameState);

  playRound(computer_choice, user_choice);
}

function liveScoreCalc(yourScore, oppScore) {
  console.log("Your Score: " + yourScore);
  userScoreUi.innerHTML = yourScore;
  console.log("Computer Score: " + oppScore);
  computerScoreUi.innerHTML = oppScore;

  if (oppScore === 5) {
    console.log("Lost");
    userScore = 0;
    computerScore = 0;
    liveScoreCalc(userScore, computerScore);
  } else if (yourScore === 5) {
    console.log("Won");
    userScore = 0;
    computerScore = 0;
    liveScoreCalc(userScore, computerScore);
  }
}

function startCountdown(whenDone) {
  if (isCountingDown) return;
  isCountingDown = true;

  let count = 3;
  gameStatus.innerHTML = count;

  const timer = setInterval(() => {
    count--;

    if (count >= 0) {
      gameStatus.innerHTML = count;
    } else {
      clearInterval(timer);
      isCountingDown = false;
      whenDone();
    }
  }, 500);
}

rpsChoice.forEach((btn) => {
  btn.addEventListener("click", () => {
    const userChoice = btn.dataset.choice;
    startCountdown(() => {
      playGame(userChoice);
      liveScoreCalc(userScore, computerScore);
    });
  });
});
