const grid = document.getElementById("recipesGrid");
const countText = document.getElementById("countText");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const caloriesFilter = document.getElementById("caloriesFilter");
const timeFilter = document.getElementById("timeFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const excludeFilter = document.getElementById("excludeFilter");

const caloriesValue = document.getElementById("caloriesValue");
const timeValue = document.getElementById("timeValue");

// Populate categories
categoryFilter.innerHTML =
  `<option value="all">Всички категории</option>` +
  CATEGORIES.map((c) => `<option value="${c.value}">${c.label}</option>`).join(
    ""
  );

function render() {
  const search = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const calories = +caloriesFilter.value;
  const time = +timeFilter.value;
  const difficulty = difficultyFilter.value;
  const exclude = excludeFilter.value
    .toLowerCase()
    .split(",")
    .map((i) => i.trim())
    .filter(Boolean);

  const filtered = recipesData.filter((r) => {
    const matchesSearch =
      !search ||
      r.name.toLowerCase().includes(search) ||
      r.ingredients.some((i) => i.includes(search));

    const matchesCategory = category === "all" || r.category === category;
    const matchesCalories = r.calories <= calories;
    const matchesTime = r.prepTime <= time;
    const matchesDifficulty =
      difficulty === "all" || r.difficulty === difficulty;
    const matchesIngredients =
      exclude.length === 0 ||
      exclude.every((ing) =>
        r.ingredients.some((ri) => ri.toLowerCase() === ing)
      );

    return (
      matchesSearch &&
      matchesCategory &&
      matchesCalories &&
      matchesTime &&
      matchesDifficulty &&
      matchesIngredients
    );
  });

  grid.innerHTML = "";
  countText.textContent = `Показване на ${filtered.length} от ${recipesData.length} рецепти`;

  if (!filtered.length) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach((r) => {
    grid.innerHTML += `
    <a href="/pages/recipe.html?id=${r.id}" class="recipe-link">
      <div class="recipe-card">
        <img src="${r.image}" alt="${r.name}">
        <div class="recipe-body">
          <h4>${r.name}</h4>
          ${r.dietaryTags
            .slice(0, 2)
            .map((t) => `<span class="badge">${t}</span>`)
            .join("")}

          <div class="meta">
            <span>⏱ ${r.prepTime}m</span>
            <span>🔥 ${r.calories} cal</span>
          </div>

          <div class="macros">
            <div><p>Protein</p><strong>${r.protein}g</strong></div>
            <div><p>Carbs</p><strong>${r.carbs}g</strong></div>
            <div><p>Fat</p><strong>${r.fat}g</strong></div>
          </div>
        </div>
      </div>
    </a>
  `;
  });
}

[
  searchInput,
  categoryFilter,
  caloriesFilter,
  timeFilter,
  difficultyFilter,
  excludeFilter,
].forEach((el) => el.addEventListener("input", render));

caloriesFilter.addEventListener(
  "input",
  () => (caloriesValue.textContent = caloriesFilter.value)
);
timeFilter.addEventListener(
  "input",
  () => (timeValue.textContent = timeFilter.value)
);

render();
