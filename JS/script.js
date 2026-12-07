const coinButton = document.querySelector("#flipBtn");
const randomButton = document.querySelector("#randomBtn");
const resultElement = document.querySelector("#result");
const coinImage = coinButton?.querySelector("img");

if (!(coinButton instanceof HTMLButtonElement)) {
  throw new Error('Missing coin button with id "flipBtn".');
}
if (!(randomButton instanceof HTMLButtonElement)) {
  throw new Error('Missing random button with id "randomBtn".');
}
if (!(resultElement instanceof HTMLElement)) {
  throw new Error('Missing result element with id "result".');
}
if (!(coinImage instanceof HTMLImageElement)) {
  throw new Error("The coin button must contain an image.");
}

let flipping = false;

function flipCoin() {
  if (flipping) return;

  flipping = true;
  coinButton.disabled = true;
  randomButton.disabled = true;
  resultElement.textContent = "Flipping...";

  const result = Math.random() < 0.5 ? "Heads" : "Tails";
  const rotation = result === "Heads" ? 1800 : 1980;
  const animation = coinImage.animate(
    [{ transform: "rotateY(0deg)" }, { transform: `rotateY(${rotation}deg)` }],
    { duration: 1000, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
  );

  animation.addEventListener(
    "finish",
    () => {
      coinImage.src = `./resources/${result.toLowerCase()}.svg`;
      resultElement.textContent = `${result}!`;
      coinButton.disabled = false;
      randomButton.disabled = false;
      flipping = false;
    },
    { once: true },
  );
}

coinButton.addEventListener("click", flipCoin);
randomButton.addEventListener("click", flipCoin);
