const form = document.getElementById("profileForm");
const cancelBtn = document.getElementById("cancelBtn");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // here you would normally save data
  // for now, we just redirect
  window.location.href = "../index.html";
});

cancelBtn.addEventListener("click", () => {
  window.location.href = "../index.html";
});
