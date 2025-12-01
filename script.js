const cardsContainer = document.getElementById("cards-container");
const timeToggleButtons = document.querySelectorAll(".time-toggle");
const cardTemplate = document.getElementById("card-template");

let activities = [];
let currentTimeframe = "daily";

async function loadData() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) {
      throw new Error("Failed to load data.json");
    }
    activities = await response.json();
    renderCards();
  } catch (error) {
    console.error(error);
    cardsContainer.innerHTML =
      '<p style="color: #fff; opacity:0.8;">Не вдалося завантажити дані.</p>';
  }
}

function renderCards() {
  cardsContainer.innerHTML = "";

  activities.forEach((activity) => {
    const { title, timeframes } = activity;
    const dataForFrame = timeframes[currentTimeframe];

    const cardNode = cardTemplate.content.cloneNode(true);
    const card = cardNode.querySelector(".card");
    const titleEl = cardNode.querySelector(".card__title");
    const currentEl = cardNode.querySelector(".card__current");
    const previousEl = cardNode.querySelector(".card__previous");

    titleEl.textContent = title;
    currentEl.textContent = `${dataForFrame.current}hrs`;

    const label =
      currentTimeframe === "daily" ? "Yesterday" : "Last week";
    previousEl.textContent = `${label} - ${dataForFrame.previous}hrs`;

    cardsContainer.appendChild(cardNode);
  });
}

function setTimeframe(newFrame) {
  if (currentTimeframe === newFrame) return;
  currentTimeframe = newFrame;

  timeToggleButtons.forEach((btn) => {
    const frame = btn.getAttribute("data-timeframe");
    btn.classList.toggle("time-toggle--active", frame === currentTimeframe);
  });

  if (activities.length) {
    renderCards();
  }
}

function addTask(task) {
  console.log("addTask called with:", task);
}

timeToggleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const frame = btn.getAttribute("data-timeframe");
    setTimeframe(frame);
  });
});

loadData();


