const form = document.getElementById("contact-form");
const success = document.getElementById("success-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  form.style.display = "none";
  success.classList.remove("hidden");

  setTimeout(() => {
    success.classList.add("hidden");
    form.style.display = "block";
    form.reset();
  }, 5000);
});
