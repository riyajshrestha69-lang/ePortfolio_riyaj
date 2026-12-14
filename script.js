"use strict";

const portraitImages = [
  "DorkDiaries-Maker-CozyWinter.png",
  "DorkDiaries-Maker-CozyWinter(3).png",
  "DorkDiaries-Maker-CozyWinter(5).png"
];

document.querySelectorAll("[data-portrait-cycle]").forEach((avatar) => {
  const image = avatar.querySelector("img");
  let portraitIndex = 0;
  let portraitTimer;

  function showNextPortrait() {
    portraitIndex = (portraitIndex + 1) % portraitImages.length;
    image.src = portraitImages[portraitIndex];
  }

  function startPortraitCycle() {
    if (portraitTimer) {
      return;
    }

    showNextPortrait();
    portraitTimer = window.setInterval(showNextPortrait, 900);
  }

  function stopPortraitCycle() {
    window.clearInterval(portraitTimer);
    portraitTimer = undefined;
    portraitIndex = 0;
    image.src = portraitImages[portraitIndex];
  }

  avatar.addEventListener("mouseenter", startPortraitCycle);
  avatar.addEventListener("mouseleave", stopPortraitCycle);
  avatar.addEventListener("focus", startPortraitCycle);
  avatar.addEventListener("blur", stopPortraitCycle);
});

const styleToggle = document.querySelector("#styleToggle");
const stylePlayground = document.querySelector("#stylePlayground");

styleToggle.addEventListener("click", () => {
  const isTransformed = stylePlayground.classList.toggle("is-transformed");
  styleToggle.setAttribute("aria-pressed", String(isTransformed));
  styleToggle.firstChild.textContent = isTransformed ? "Reset the style " : "Change the style ";
});

const visitorName = document.querySelector("#visitorName");
const greeting = document.querySelector("#greeting");
const greetButton = document.querySelector("#greetButton");

function greetVisitor() {
  const name = visitorName.value.trim();
  greeting.textContent = name
    ? `Hello, ${name}! Thanks for exploring my portfolio.`
    : "Type your name above and I'll say hello!";
}

greetButton.addEventListener("click", greetVisitor);
visitorName.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    greetVisitor();
  }
});

const countButton = document.querySelector("#countButton");
const clickCount = document.querySelector("#clickCount");
let count = 0;

countButton.addEventListener("click", () => {
  count += 1;
  clickCount.textContent = String(count).padStart(2, "0");
});
