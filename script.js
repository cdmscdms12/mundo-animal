/* =========================================================
   Mundo Animal — lógica de la página
   Sin dependencias: se puede abrir index.html directamente.
   ========================================================= */

const ANIMALS = [
  {
    id: "leon",
    name: "León",
    emoji: "🦁",
    category: "Mamíferos",
    habitat: "Sabana africana",
    diet: "Carnívoro",
    lifespan: "10–14 años",
    description: "El rey de la sabana vive en manadas donde las leonas son las grandes cazadoras.",
    fact: "El rugido de un león adulto puede oírse a 8 km de distancia.",
    colors: ["#f8c471", "#e07b39"],
  },
  {
    id: "elefante",
    name: "Elefante",
    emoji: "🐘",
    category: "Mamíferos",
    habitat: "Sabanas y bosques de África y Asia",
    diet: "Herbívoro",
    lifespan: "60–70 años",
    description: "El animal terrestre más grande, con una memoria prodigiosa y una trompa muy versátil.",
    fact: "Los elefantes son uno de los pocos animales capaces de reconocerse en un espejo.",
    colors: ["#b8c4d0", "#6d7f91"],
  },
  {
    id: "jirafa",
    name: "Jirafa",
    emoji: "🦒",
    category: "Mamíferos",
    habitat: "Sabana africana",
    diet: "Herbívoro",
    lifespan: "20–25 años",
    description: "El mamífero más alto del planeta: su cuello puede medir más de dos metros.",
    fact: "El corazón de una jirafa pesa unos 11 kg para bombear sangre hasta su cabeza.",
    colors: ["#f5d78e", "#c98a2e"],
  },
  {
    id: "panda",
    name: "Oso panda",
    emoji: "🐼",
    category: "Mamíferos",
    habitat: "Bosques de bambú de China",
    diet: "Herbívoro",
    lifespan: "20 años",
    description: "Un oso muy tranquilo que dedica gran parte de su día a comer bambú.",
    fact: "Un panda adulto come entre 12 y 38 kg de bambú cada día.",
    colors: ["#e8edf0", "#9aa7ad"],
  },
  {
    id: "zorro",
    name: "Zorro rojo",
    emoji: "🦊",
    category: "Mamíferos",
    habitat: "Bosques, montañas y ciudades",
    diet: "Omnívoro",
    lifespan: "3–6 años",
    description: "Astuto y adaptable, el zorro rojo habita desde bosques hasta zonas urbanas.",
    fact: "Los zorros usan el campo magnético de la Tierra para orientarse al cazar.",
    colors: ["#f9a86b", "#d85c26"],
  },
  {
    id: "canguro",
    name: "Canguro",
    emoji: "🦘",
    category: "Mamíferos",
    habitat: "Australia",
    diet: "Herbívoro",
    lifespan: "8–12 años",
    description: "Símbolo de Australia, se desplaza a saltos y cría a sus bebés en una bolsa.",
    fact: "Los canguros no pueden caminar hacia atrás por la forma de sus patas y su cola.",
    colors: ["#f4c48f", "#b97a3d"],
  },
  {
    id: "pinguino",
    name: "Pingüino emperador",
    emoji: "🐧",
    category: "Aves",
    habitat: "Antártida y hemisferio sur",
    diet: "Carnívoro",
    lifespan: "15–20 años",
    description: "Ave marina que no vuela pero nada como un torpedo en aguas heladas.",
    fact: "Los pingüinos emperador pueden bucear más de 500 metros de profundidad.",
    colors: ["#a9d6e5", "#3f7c9c"],
  },
  {
    id: "buho",
    name: "Búho",
    emoji: "🦉",
    category: "Aves",
    habitat: "Bosques y selvas de todo el mundo",
    diet: "Carnívoro",
    lifespan: "10–20 años",
    description: "Ave rapaz nocturna con vista y oído extraordinarios para cazar en la oscuridad.",
    fact: "Los búhos pueden girar la cabeza hasta 270 grados.",
    colors: ["#d7c4a3", "#8a6d3b"],
  },
  {
    id: "colibri",
    name: "Colibrí",
    emoji: "🐦",
    category: "Aves",
    habitat: "América",
    diet: "Herbívoro",
    lifespan: "3–5 años",
    description: "El ave más pequeña del mundo y una de las más ágiles: puede volar hacia atrás.",
    fact: "Un colibrí puede batir sus alas hasta 80 veces por segundo.",
    colors: ["#8fe3c0", "#1f9d74"],
  },
  {
    id: "delfin",
    name: "Delfín",
    emoji: "🐬",
    category: "Marinos",
    habitat: "Océanos cálidos y templados",
    diet: "Carnívoro",
    lifespan: "25–40 años",
    description: "Mamífero marino muy inteligente que se comunica con silbidos y chasquidos.",
    fact: "Los delfines duermen con un solo hemisferio cerebral a la vez.",
    colors: ["#9ed8f5", "#2f86c5"],
  },
  {
    id: "pulpo",
    name: "Pulpo",
    emoji: "🐙",
    category: "Marinos",
    habitat: "Océanos de todo el mundo",
    diet: "Carnívoro",
    lifespan: "1–2 años",
    description: "Maestro del camuflaje con ocho brazos llenos de ventosas y una gran inteligencia.",
    fact: "Los pulpos tienen tres corazones y su sangre es azul.",
    colors: ["#f7a8c4", "#c2497a"],
  },
  {
    id: "tortuga",
    name: "Tortuga marina",
    emoji: "🐢",
    category: "Marinos",
    habitat: "Océanos tropicales y templados",
    diet: "Omnívora",
    lifespan: "60–80 años",
    description: "Viajera incansable que recorre miles de kilómetros entre sus zonas de cría y alimentación.",
    fact: "Algunas tortugas marinas pueden vivir más de 100 años.",
    colors: ["#a8e6a3", "#2f8f5b"],
  },
  {
    id: "ballena",
    name: "Ballena azul",
    emoji: "🐋",
    category: "Marinos",
    habitat: "Todos los océanos",
    diet: "Carnívoro (krill)",
    lifespan: "80–90 años",
    description: "El animal más grande que ha existido, capaz de comunicarse a cientos de kilómetros.",
    fact: "Su corazón puede pesar más de 180 kg y su lengua, como un elefante adulto.",
    colors: ["#8ab8f0", "#2b5fa8"],
  },
  {
    id: "cocodrilo",
    name: "Cocodrilo",
    emoji: "🐊",
    category: "Reptiles",
    habitat: "Ríos y pantanos tropicales",
    diet: "Carnívoro",
    lifespan: "60–70 años",
    description: "Reptil prehistórico con una mordida potentísima y una paciencia infinita.",
    fact: "Los cocodrilos no pueden sacar la lengua: está unida al paladar.",
    colors: ["#9fd49b", "#3f7d3a"],
  },
  {
    id: "camaleon",
    name: "Camaleón",
    emoji: "🦎",
    category: "Reptiles",
    habitat: "Selvas y desiertos de África",
    diet: "Carnívoro",
    lifespan: "5–10 años",
    description: "Especialista en camuflaje que cambia de color y mueve cada ojo de forma independiente.",
    fact: "Su lengua puede ser más larga que su propio cuerpo y se dispara en milisegundos.",
    colors: ["#c7f0a1", "#5a9e2f"],
  },
  {
    id: "mariposa",
    name: "Mariposa monarca",
    emoji: "🦋",
    category: "Insectos",
    habitat: "Praderas, jardines y bosques",
    diet: "Herbívoro",
    lifespan: "2–6 semanas (adulta)",
    description: "Icono de la polinización y protagonista de una de las migraciones más espectaculares.",
    fact: "Las mariposas monarca migran hasta 4.000 km cada año.",
    colors: ["#ffcf87", "#f08a24"],
  },
  {
    id: "abeja",
    name: "Abeja",
    emoji: "🐝",
    category: "Insectos",
    habitat: "Todo el mundo",
    diet: "Herbívoro",
    lifespan: "30–60 días",
    description: "Polinizadora esencial para la naturaleza y para gran parte de los cultivos que comemos.",
    fact: "Una colmena puede visitar millones de flores en un solo día.",
    colors: ["#ffe38a", "#e0a800"],
  },
  {
    id: "mariquita",
    name: "Mariquita",
    emoji: "🐞",
    category: "Insectos",
    habitat: "Jardines, campos y bosques",
    diet: "Carnívoro",
    lifespan: "1–2 años",
    description: "Pequeño escarabajo de colores vivos que es un gran aliado contra los pulgones.",
    fact: "Una sola mariquita puede comer hasta 5.000 pulgones a lo largo de su vida.",
    colors: ["#ffb3b3", "#d62828"],
  },
];

const CATEGORIES = ["Todos", "Mamíferos", "Aves", "Marinos", "Reptiles", "Insectos"];

const QUIZ = [
  {
    q: "¿Cuál es el animal más grande que ha existido?",
    options: ["El elefante africano", "La ballena azul", "El tiburón ballena", "La jirafa"],
    answer: 1,
    explanation: "La ballena azul puede medir hasta 30 metros y pesar unas 180 toneladas.",
  },
  {
    q: "¿Cuántos corazones tiene un pulpo?",
    options: ["Uno", "Dos", "Tres", "Cuatro"],
    answer: 2,
    explanation: "Dos bombean sangre a las branquias y uno al resto del cuerpo. Su sangre es azul.",
  },
  {
    q: "¿Qué ave puede girar la cabeza casi 270 grados?",
    options: ["El pingüino", "El búho", "El colibrí", "El cóndor"],
    answer: 1,
    explanation: "Sus ojos son fijos en las órbitas, así que gira la cabeza para mirar a su alrededor.",
  },
  {
    q: "¿Cuánto bambú puede comer un panda al día?",
    options: ["Entre 1 y 3 kg", "Entre 12 y 38 kg", "Entre 50 y 70 kg", "Menos de 1 kg"],
    answer: 1,
    explanation: "El bambú es poco nutritivo, por eso el panda pasa gran parte del día comiendo.",
  },
  {
    q: "¿Qué animal no puede caminar hacia atrás?",
    options: ["El canguro", "El zorro", "El camaleón", "La jirafa"],
    answer: 0,
    explanation: "La forma de sus patas y su cola se lo impiden.",
  },
  {
    q: "¿Cómo se orientan los zorros para cazar?",
    options: ["Solo por el olfato", "Con el campo magnético de la Tierra", "Siguiendo la luna", "Por el sonido del viento"],
    answer: 1,
    explanation: "Los zorros son el único animal conocido que usa el campo magnético para localizar presas.",
  },
];

/* ---------- Utilidades ---------- */

function normalize(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ---------- Tema claro / oscuro ---------- */

const themeToggle = document.getElementById("theme-toggle");

function syncThemeIcon() {
  const isDark = document.documentElement.dataset.theme === "dark";
  if (themeToggle) {
    themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-label", isDark ? "Activar modo claro" : "Activar modo oscuro");
  }
}

if (themeToggle) {
  syncThemeIcon();
  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    if (isDark) {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = "dark";
    }
    try {
      localStorage.setItem("mundo-animal-theme", isDark ? "light" : "dark");
    } catch (e) {}
    syncThemeIcon();
  });
}

/* ---------- Fichas de animales ---------- */

const grid = document.getElementById("animal-grid");
const filtersEl = document.getElementById("filters");
const searchInput = document.getElementById("search-input");
const resultsCount = document.getElementById("results-count");
const emptyState = document.getElementById("empty-state");
const resetFiltersBtn = document.getElementById("reset-filters");
const statAnimals = document.getElementById("stat-animals");

let activeCategory = "Todos";

if (statAnimals) statAnimals.textContent = String(ANIMALS.length);

function renderFilters() {
  if (!filtersEl) return;
  filtersEl.innerHTML = CATEGORIES.map((category) => {
    const count =
      category === "Todos"
        ? ANIMALS.length
        : ANIMALS.filter((a) => a.category === category).length;
    return `
      <button
        class="filter-chip${category === activeCategory ? " is-active" : ""}"
        type="button"
        data-category="${escapeHtml(category)}"
        aria-pressed="${category === activeCategory}"
      >
        ${escapeHtml(category)} <span class="chip-count">${count}</span>
      </button>`;
  }).join("");
}

function cardTemplate(animal) {
  const [from, to] = animal.colors;
  return `
    <article class="animal-card" data-id="${animal.id}">
      <div class="card-art" style="--from:${from}; --to:${to}">
        <span class="category-pill">${escapeHtml(animal.category)}</span>
        <span class="card-emoji" role="img" aria-label="${escapeHtml(animal.name)}">${animal.emoji}</span>
      </div>
      <div class="card-body">
        <h3>${escapeHtml(animal.name)}</h3>
        <p>${escapeHtml(animal.description)}</p>
        <button class="card-link" type="button" data-open="${animal.id}">
          Ver ficha <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>`;
}

function renderAnimals() {
  if (!grid) return;
  const query = normalize(searchInput ? searchInput.value : "");
  const visible = ANIMALS.filter((animal) => {
    const matchesCategory = activeCategory === "Todos" || animal.category === activeCategory;
    const haystack = normalize(
      `${animal.name} ${animal.category} ${animal.habitat} ${animal.description} ${animal.diet}`
    );
    const matchesQuery = query === "" || haystack.includes(query);
    return matchesCategory && matchesQuery;
  });

  grid.innerHTML = visible.map(cardTemplate).join("");

  if (resultsCount) {
    const noun = visible.length === 1 ? "animal" : "animales";
    resultsCount.textContent =
      query || activeCategory !== "Todos"
        ? `Mostrando ${visible.length} ${noun} de ${ANIMALS.length}`
        : `Mostrando los ${ANIMALS.length} animales de la guía`;
  }

  if (emptyState) emptyState.hidden = visible.length !== 0;
}

if (filtersEl) {
  filtersEl.addEventListener("click", (event) => {
    const chip = event.target.closest(".filter-chip");
    if (!chip) return;
    activeCategory = chip.dataset.category;
    renderFilters();
    renderAnimals();
  });
}

if (searchInput) {
  searchInput.addEventListener("input", renderAnimals);
}

if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener("click", () => {
    activeCategory = "Todos";
    if (searchInput) searchInput.value = "";
    renderFilters();
    renderAnimals();
    if (searchInput) searchInput.focus();
  });
}

/* ---------- Modal de ficha ---------- */

const modal = document.getElementById("modal");
const modalContent = document.getElementById("modal-content");
const modalClose = document.getElementById("modal-close");
let lastFocused = null;

function openModal(animalId) {
  const animal = ANIMALS.find((a) => a.id === animalId);
  if (!animal || !modal || !modalContent) return;

  const [from, to] = animal.colors;
  modalContent.innerHTML = `
    <div class="modal-art" style="--from:${from}; --to:${to}">
      <span class="modal-emoji" role="img" aria-label="${escapeHtml(animal.name)}">${animal.emoji}</span>
      <span class="category-pill">${escapeHtml(animal.category)}</span>
    </div>
    <div class="modal-body">
      <h2 id="modal-title">${escapeHtml(animal.name)}</h2>
      <p class="modal-desc">${escapeHtml(animal.description)}</p>
      <dl class="modal-facts">
        <div>
          <dt>🏞️ Hábitat</dt>
          <dd>${escapeHtml(animal.habitat)}</dd>
        </div>
        <div>
          <dt>🍽️ Alimentación</dt>
          <dd>${escapeHtml(animal.diet)}</dd>
        </div>
        <div>
          <dt>⏳ Longevidad</dt>
          <dd>${escapeHtml(animal.lifespan)}</dd>
        </div>
      </dl>
      <div class="modal-curiosity">
        <strong>💡 ¿Sabías que…?</strong>
        <p>${escapeHtml(animal.fact)}</p>
      </div>
    </div>`;

  lastFocused = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  if (modalClose) modalClose.focus();
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

if (grid) {
  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".animal-card");
    if (!card) return;
    openModal(card.dataset.id);
  });
}

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

/* ---------- Quiz ---------- */

const quizCard = document.getElementById("quiz-card");
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function renderQuizQuestion() {
  if (!quizCard) return;
  const item = QUIZ[quizIndex];
  const progress = Math.round((quizIndex / QUIZ.length) * 100);
  quizAnswered = false;

  quizCard.innerHTML = `
    <div class="quiz-top">
      <span class="quiz-step">Pregunta ${quizIndex + 1} de ${QUIZ.length}</span>
      <span class="quiz-score">Aciertos: ${quizScore}</span>
    </div>
    <div class="quiz-progress" aria-hidden="true"><span style="width:${progress}%"></span></div>
    <h3 class="quiz-question">${escapeHtml(item.q)}</h3>
    <div class="quiz-options" role="group" aria-label="Opciones de respuesta">
      ${item.options
        .map(
          (option, index) => `
        <button class="quiz-option" type="button" data-index="${index}">
          <span class="option-letter">${String.fromCharCode(65 + index)}</span>
          <span>${escapeHtml(option)}</span>
        </button>`
        )
        .join("")}
    </div>
    <div class="quiz-feedback" id="quiz-feedback" hidden></div>
    <div class="quiz-actions">
      <button class="btn btn-primary" id="quiz-next" type="button" hidden>
        ${quizIndex === QUIZ.length - 1 ? "Ver resultado" : "Siguiente pregunta"}
      </button>
    </div>`;

  quizCard.querySelectorAll(".quiz-option").forEach((button) => {
    button.addEventListener("click", () => selectQuizOption(Number(button.dataset.index)));
  });

  const nextBtn = document.getElementById("quiz-next");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (quizIndex < QUIZ.length - 1) {
        quizIndex += 1;
        renderQuizQuestion();
      } else {
        renderQuizResult();
      }
    });
  }
}

function selectQuizOption(selected) {
  if (quizAnswered) return;
  quizAnswered = true;

  const item = QUIZ[quizIndex];
  const isCorrect = selected === item.answer;
  if (isCorrect) quizScore += 1;

  quizCard.querySelectorAll(".quiz-option").forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add("is-correct");
    if (index === selected && !isCorrect) button.classList.add("is-wrong");
  });

  const feedback = document.getElementById("quiz-feedback");
  if (feedback) {
    feedback.hidden = false;
    feedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;
    feedback.innerHTML = `<strong>${isCorrect ? "¡Correcto! 🎉" : "Casi… ❌"}</strong> ${escapeHtml(item.explanation)}`;
  }

  const scoreEl = quizCard.querySelector(".quiz-score");
  if (scoreEl) scoreEl.textContent = `Aciertos: ${quizScore}`;

  const nextBtn = document.getElementById("quiz-next");
  if (nextBtn) nextBtn.hidden = false;
}

function renderQuizResult() {
  if (!quizCard) return;
  let title = "¡Eres un auténtico naturalista! 🏆";
  let message = "Lo sabes todo sobre el reino animal. ¡Impresionante!";

  if (quizScore <= 2) {
    title = "Buen comienzo 🐣";
    message = "Todos los grandes exploradores empiezan por algún sitio. ¡Vuelve a intentarlo!";
  } else if (quizScore <= 4) {
    title = "¡Vas por buen camino! 🦊";
    message = "Tienes buena base. Repasa las fichas y seguro que la próxima vez lo bordas.";
  }

  quizCard.innerHTML = `
    <div class="quiz-result">
      <span class="quiz-result-emoji" aria-hidden="true">${quizScore === QUIZ.length ? "🏆" : quizScore >= 3 ? "🌟" : "🐾"}</span>
      <p class="quiz-result-score">${quizScore} / ${QUIZ.length}</p>
      <h3>${title}</h3>
      <p>${message}</p>
      <div class="quiz-actions">
        <button class="btn btn-primary" id="quiz-restart" type="button">Volver a intentarlo</button>
        <a class="btn btn-ghost" href="#animales">Repasar animales</a>
      </div>
    </div>`;

  const restart = document.getElementById("quiz-restart");
  if (restart) {
    restart.addEventListener("click", () => {
      quizIndex = 0;
      quizScore = 0;
      renderQuizQuestion();
    });
  }
}

/* ---------- Inicio ---------- */

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

renderFilters();
renderAnimals();
renderQuizQuestion();
