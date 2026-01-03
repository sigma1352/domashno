const form = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  if (usernameInput.value.trim() === "") {
    usernameError.textContent = "Username is required";
    usernameError.style.display = "block";
    valid = false;
  } else {
    usernameError.style.display = "none";
  }

  if (passwordInput.value.trim() === "") {
    passwordError.textContent = "Password is required";
    passwordError.style.display = "block";
    valid = false;
  } else if (passwordInput.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    passwordError.style.display = "block";
    valid = false;
  } else {
    passwordError.style.display = "none";
  }

  if (valid) {
    form.reset();
    window.location.href = "/"; // Redirect to homepage
  }
});
