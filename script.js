let currentStep = 0;
let totalSum = 0;

// Seleção de elementos do DOM
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");

const btnStart = document.getElementById("btn-start");
const btnYes = document.getElementById("btn-yes");
const btnNo = document.getElementById("btn-no");
const btnRestart = document.getElementById("btn-restart");

const stepTitle = document.getElementById("step-title");
const grid = document.getElementById("grid");
const finalNumber = document.getElementById("final-number");

// Event Listeners
btnStart.addEventListener("click", startGame);
btnYes.addEventListener("click", () => answer(true));
btnNo.addEventListener("click", () => answer(false));
btnRestart.addEventListener("click", startGame);

// Gera dinamicamente os números de cada uma das 6 tabelas
function generateTableNumbers(bitPower) {
  const numbers = [];
  const bitValue = Math.pow(2, bitPower);

  for (let i = 1; i <= 63; i++) {
    if ((i & bitValue) !== 0) {
      numbers.push(i);
    }
  }
  return numbers;
}

function startGame() {
  currentStep = 0;
  totalSum = 0;
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  renderStep();
}

function renderStep() {
  stepTitle.innerText = `Visão ${currentStep + 1} de 6`;

  const numbers = generateTableNumbers(currentStep);
  grid.innerHTML = "";

  numbers.forEach((num) => {
    const card = document.createElement("div");
    card.className = "num-card";
    card.innerText = num;
    grid.appendChild(card);
  });
}

function answer(isPresent) {
  if (isPresent) {
    totalSum += Math.pow(2, currentStep);
  }

  currentStep++;

  if (currentStep < 6) {
    renderStep();
  } else {
    showResult();
  }
}

function showResult() {
  gameScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  finalNumber.innerText = totalSum;
}
