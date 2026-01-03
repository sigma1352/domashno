// Toggle avatar dropdown
const avatarBtn = document.querySelector(".avatar-btn");
const dropdownMenu = document.querySelector(".dropdown-menu");

avatarBtn.addEventListener("click", () => {
  dropdownMenu.classList.toggle("hidden");
});

// Close dropdown if clicked outside
document.addEventListener("click", (e) => {
  if (!avatarBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.add("hidden");
  }
});
