function getComputerChoice() {
  const computer_choice = Math.floor(Math.random() * 3);
  if (computer_choice === 0) {
    return "rock";
  } else if (computer_choice === 1) {
    return "paper";
  } else {
    return "scissor";
  }
}
const computer_choice = getComputerChoice();
