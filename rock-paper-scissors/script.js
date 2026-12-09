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

const computer_choice = getComputerChoice();
const user_choice = getUserChoice();
