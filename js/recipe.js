const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const recipe = recipesData.find((r) => r.id === id);

if (!recipe) {
  document.body.innerHTML = "<h1>Recipe not found</h1>";
  throw new Error("Recipe not found");
}

// Hero
document.getElementById("recipe-image").src = recipe.image;
document.getElementById("recipe-name").textContent = recipe.name;

// Difficulty
document.getElementById("recipe-difficulty").textContent = recipe.difficulty;
document.getElementById("difficulty-text").textContent = recipe.difficulty;

// Tags
const tagsEl = document.getElementById("dietary-tags");
recipe.dietaryTags.forEach((tag) => {
  const span = document.createElement("span");
  span.className = "badge";
  span.textContent = tag;
  tagsEl.appendChild(span);
});

// Meta
document.getElementById("prep-time").textContent = recipe.prepTime;
document.getElementById("calories").textContent = recipe.calories;

// Nutrition
document.getElementById("nf-calories").textContent = recipe.calories;
document.getElementById("nf-protein").textContent = recipe.protein;
document.getElementById("nf-carbs").textContent = recipe.carbs;
document.getElementById("nf-fat").textContent = recipe.fat;

// Ingredients
const ingEl = document.getElementById("ingredients");
recipe.ingredients.forEach((i) => {
  const li = document.createElement("li");
  li.textContent = i;
  ingEl.appendChild(li);
});

// Instructions
// const instEl = document.getElementById("instructions");
// recipe.instructions.forEach((step) => {
//   const li = document.createElement("li");
//   li.textContent = step;
//   instEl.appendChild(li);
// });

const instructionsList = document.getElementById("instructionsList");
instructionsList.innerHTML = "";

// Get instructions for this recipe
const instructions = recipeInstructions[recipe.id] || [];

instructions.forEach((instruction, index) => {
  instructionsList.innerHTML += `
    <li class="instruction-item">
      <span class="instruction-step">${index + 1}</span>
      <p class="instruction-text">${instruction}</p>
    </li>
  `;
});

