const messages = [
  "Bom dia, minha nuvenzinha de algodão doce ☁️❤️",
  "Antes desse dia começar",
  "Preciso que você escute uma coisa",
  "Você é maravilhosa! 🤩",
  "Você é brilhante! ✨",
  "Você é muito mais forte do que pensa ser! 💪🏼",
  "Doce? Com certeza! 🥝",
  "Sensível? Também! 🌹",
  "Você já passou por muita tempestade e não derreteu nem uma vez",
  "Só ajudou a transformar nessa mulher incrível que hoje é meu amor ❤️",
  "Que seja mais um dia para sua magia acontecer",
  "A magia de iluminar o dia das pessoas com esse sorriso radiante ✨",
  "Um dia maravilhoso para você, meu amor ❤️ 🥰"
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
