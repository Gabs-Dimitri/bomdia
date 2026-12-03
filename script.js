const messages = [
  "Bom dia, minha obra prima ❤️",
  "De frente: estonteante",
  "De costas: maravilhosa",
  "De lado: linda",
  "De perto: ainda melhor",
  "Achou que eu estava falando de você?",
  "Você está certa, eu estava mesmo",
  "Lembre-se, você não apenas acorda para vida",
  "Você governa e conquista",
  "Que seja mais um dia de recuperação e de coisas boas, meu amor ❤️",
  "Um bom dia para você, meu anjo ❤️"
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
