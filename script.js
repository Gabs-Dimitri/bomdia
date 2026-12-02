const messages = [
  "bom dia, minha rainha ❤️",
  "passando para lembrar...",
  "você é maravilhosa...",
  "engraçada...",
  "corajosa...",
  "tem um cabelo lindo...",
  "um sorriso incrível...",
  "e tem um corpo absurdamente perfeito...",
  "os dias nem sempre serão sem dores, afinal, nem tudo é um mar de rosas...",
  "mas você",
  "está sempre maravilhosa",
  "então nada de deixar essa dor atrapalhar o seu dia",
  "cabeça para cima e repouso direito, com foco nessa melhora",
  "um bom dia para você, meu anjo ❤️"
];

const messageElement = document.getElementById("message");
const subtitleElement = document.getElementById("subtitle");
const stepLabel = document.getElementById("step-label");
const button = document.getElementById("next-button");
const buttonText = button.querySelector("span");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

let currentIndex = 0;

function showMessage(index) {
  messageElement.classList.add("changing");

  window.setTimeout(() => {
    messageElement.textContent = messages[index];
    messageElement.classList.remove("changing");
  }, 180);

  const isFinal = index === messages.length - 1;
  stepLabel.textContent = isFinal ? "COM TODO O MEU CARINHO" : "UM CARINHO PARA COMEÇAR O DIA";
  subtitleElement.textContent = isFinal
    ? "Que seu dia seja leve e cheio de coisas boas. ❤️"
    : "Só mais uma coisinha que você merece ouvir...";
  progressFill.style.width = `${(index / (messages.length - 1)) * 100}%`;
  progressText.textContent = `${index} de ${messages.length - 1}`;

  buttonText.textContent = isFinal ? "Ler novamente" : "Continuar";
  button.querySelector(".button-heart").textContent = isFinal ? "♥" : "♡";
}

button.addEventListener("click", () => {
  if (currentIndex === messages.length - 1) {
    currentIndex = 0;
  } else {
    currentIndex += 1;
  }

  showMessage(currentIndex);
});

showMessage(currentIndex);
