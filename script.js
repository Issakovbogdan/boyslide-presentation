
const stage = document.getElementById("stage");
const content = document.getElementById("content");
const counter = document.getElementById("counter");

/* МАСШТАБИРОВАНИЕ СЦЕНЫ 16:9 */

function resizeStage() {
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const scale = Math.min(
    screenWidth / 1920,
    screenHeight / 1080
  );

  stage.style.setProperty("--scale", scale);
}

window.addEventListener("resize", resizeStage);
window.addEventListener("orientationchange", resizeStage);

resizeStage();

/* ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ */

let currentScreen = 1;

function renderScreen(number) {
  currentScreen = number;

  counter.textContent =
    String(number).padStart(2, "0") + " / 03";

  content.style.animation = "none";

  // Перезапуск анимации
  void content.offsetWidth;

  content.style.animation = "appear 0.7s ease both";

  if (number === 1) {
    content.innerHTML = `
      <div class="eyebrow">
        INTERACTIVE PRESENTATION · 2027
      </div>

      <h1>
        Планы от<br>
        <span>BoySlide</span>
      </h1>

      <p class="subtitle">
        Знания. Идеи. Актуальность.
      </p>

      <button class="primary-button" data-next="2">
        Начать знакомство
        <span>→</span>
      </button>
    `;
  }

  if (number === 2) {
    content.innerHTML = `
      <div class="eyebrow">
        CHAPTER 01 · INTRODUCTION
      </div>

      <h1>
        Добро пожаловать<br>
        <span>в BoySlide</span>
      </h1>

      <p class="subtitle">
        Здесь мы знакомимся с проектом,<br>
        его идеями и планами на будущее.
      </p>

      <button class="primary-button" data-next="3">
        Продолжить
        <span>→</span>
      </button>

      <button class="secondary-button" data-next="1">
        Назад
      </button>
    `;
  }

  if (number === 3) {
    content.innerHTML = `
      <div class="eyebrow">
        BOYSLIDE · THREE DIRECTIONS
      </div>

      <h1>
        <span>Знания.</span><br>
        Идеи.<br>
        Актуальность.
      </h1>

      <p class="subtitle">
        Три направления.<br>
        Одна система.
      </p>

      <button class="secondary-button" data-next="2">
        Назад
      </button>
    `;
  }
}

/* ОБРАБОТКА НАЖАТИЙ */

content.addEventListener("click", function(event) {
  const button = event.target.closest("[data-next]");

  if (!button) return;

  const nextScreen = Number(button.dataset.next);

  if (
    Number.isInteger(nextScreen) &&
    nextScreen >= 1 &&
    nextScreen <= 3
  ) {
    renderScreen(nextScreen);
  }
});

/* ПЕРВЫЙ ЭКРАН */

renderScreen(1);
