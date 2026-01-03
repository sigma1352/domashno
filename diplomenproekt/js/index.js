const categories = [
  { name: "Основни ястия", count: 245 },
  { name: "Междинни хранения", count: 189 },
  { name: "Десерти", count: 156 },
  { name: "Напитки", count: 98 },
  { name: "Вегетарианско", count: 312 },
  { name: "Без глутен", count: 234 },
  { name: "Нисковъглехидратно", count: 198 },
  { name: "Спортно хранене", count: 145 },
];

const grid = document.getElementById("categoriesGrid");

categories.forEach((cat) => {
  const card = document.createElement("div");
  card.className = "category-card";

  card.innerHTML = `
    <h3>${cat.name}</h3>
    <p>${cat.count} рецепти</p>
  `;

  grid.appendChild(card);
});
