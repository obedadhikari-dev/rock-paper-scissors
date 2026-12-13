const rpsChoice = document.querySelectorAll(".select-rps");
const scoreModal = document.querySelector("#scoreResult");
let resultMsg = document.querySelector("#result-message");
let finalScore = document.querySelector("#final-score");
let playAgain = document.querySelector(".restart-btn");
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

playAgain.addEventListener("click", () => {
  scoreModal.close();
  userScoreUi.innerHTML = 0;
  computerScoreUi.innerHTML = 0;
});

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
    resultMsg.textContent = "Try Again :( !!";
    scoreModal.showModal();
    finalScore.textContent = oppScore + " - " + yourScore;
    userScore = 0;
    computerScore = 0;
    liveScoreCalc(yourScore, oppScore);
  } else if (yourScore === 5) {
    resultMsg.textContent = "Yayyyy Congrats :) !!";
    scoreModal.showModal();
    console.log("Won");
    finalScore.textContent = oppScore + " - " + yourScore;
    userScore = 0;
    computerScore = 0;
    liveScoreCalc(yourScore, oppScore);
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
