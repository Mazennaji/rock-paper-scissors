const clickSound = new Audio("assets/click.mp3");
const winSound = new Audio("assets/win.mp3");
const loseSound = new Audio("assets/lose.mp3");
const drawSound = new Audio("assets/draw.mp3");
const lostSound = new Audio("assets/lost.mp3");
const winnerSound = new Audio("assets/winner.wav");

function safePlay(audio) {
  if (!audio) return;
  audio.currentTime = 0;
  audio.play().catch(() => { });
}

let playerScore = 0;
let computerScore = 0;
let difficulty = "normal";
let triesLeft = 3;
let gameOver = false;

const choices = ["rock", "paper", "scissors"];

const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const playerChoiceEl = document.getElementById("player-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const resultTextEl = document.getElementById("result-text");
const difficultySelect = document.getElementById("difficulty");
const resetBtn = document.getElementById("reset-btn");
const choiceButtons = document.querySelectorAll(".choice-btn");

difficultySelect.addEventListener("change", () => {
  difficulty = difficultySelect.value;
});

resetBtn.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  triesLeft = 3;
  gameOver = false;
  updateScores();
  playerChoiceEl.textContent = "-";
  computerChoiceEl.textContent = "-";
  setResultMessage("Make your move!", "draw");
});

choiceButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (gameOver) return;
    const playerChoice = btn.dataset.choice;
    handlePlayerMove(playerChoice);
    choiceButtons.forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    safePlay(clickSound);
  });
});

function handlePlayerMove(playerChoice) {
  if (triesLeft <= 0) return;

  const computerChoice = getComputerChoice(playerChoice, difficulty);
  const result = getResult(playerChoice, computerChoice);

  playerChoiceEl.textContent = capitalize(playerChoice);
  computerChoiceEl.textContent = capitalize(computerChoice);

  if (result === "win") {
    playerScore++;
    setResultMessage("You Win! 🎉", "win");
    safePlay(winSound);
  } else if (result === "lose") {
    computerScore++;
    setResultMessage("You Lose! 😢", "lose");
    safePlay(loseSound);
  } else {
    setResultMessage("It's a Draw 🤝", "draw");
    safePlay(drawSound);
  }

  triesLeft--;
  updateScores();

  if (triesLeft === 0) endGame();
}

function endGame() {
  gameOver = true;

  if (playerScore > computerScore) {
    setResultMessage("🏆 You win the best of 3!", "win");
    safePlay(winnerSound);
  } else if (computerScore > playerScore) {
    setResultMessage("💀 You lost the best of 3!", "lose");
    safePlay(lostSound);
  } else {
    setResultMessage("🤝 Best of 3 ended in a Draw!", "draw");
    safePlay(drawSound);
  }
}

function getRandomChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function getWinningMoveAgainst(move) {
  if (move === "rock") return "paper";
  if (move === "paper") return "scissors";
  return "rock";
}

function getLosingMoveAgainst(move) {
  if (move === "rock") return "scissors";
  if (move === "paper") return "rock";
  return "paper";
}

function getComputerChoice(playerChoice, difficulty) {
  const r = Math.random();

  if (difficulty === "easy") {
    if (r < 0.6) return getLosingMoveAgainst(playerChoice);
    return getRandomChoice();
  }

  if (difficulty === "hard") {
    if (r < 0.6) return getWinningMoveAgainst(playerChoice);
    return getRandomChoice();
  }

  return getRandomChoice();
}

function getResult(player, computer) {
  if (player === computer) return "draw";
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "win";
  }
  return "lose";
}

function updateScores() {
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
}

function setResultMessage(message, type) {
  resultTextEl.textContent = message;
  resultTextEl.classList.remove("result-win", "result-lose", "result-draw", "pop");
  if (type === "win") resultTextEl.classList.add("result-win");
  else if (type === "lose") resultTextEl.classList.add("result-lose");
  else resultTextEl.classList.add("result-draw");
  void resultTextEl.offsetWidth;
  resultTextEl.classList.add("pop");
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
