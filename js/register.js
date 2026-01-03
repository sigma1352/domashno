const form = document.getElementById("registerForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;

  // Username
  if (username.value.trim() === "") {
    usernameError.textContent = "Username is required";
    usernameError.style.display = "block";
    valid = false;
  } else {
    usernameError.style.display = "none";
  }

  // Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() === "") {
    emailError.textContent = "Email is required";
    emailError.style.display = "block";
    valid = false;
  } else if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = "Invalid email address";
    emailError.style.display = "block";
    valid = false;
  } else {
    emailError.style.display = "none";
  }

  // Password
  if (password.value.trim() === "") {
    passwordError.textContent = "Password is required";
    passwordError.style.display = "block";
    valid = false;
  } else if (password.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    passwordError.style.display = "block";
    valid = false;
  } else {
    passwordError.style.display = "none";
  }

  // Confirm Password
  if (confirmPassword.value.trim() === "") {
    confirmPasswordError.textContent = "Please confirm your password";
    confirmPasswordError.style.display = "block";
    valid = false;
  } else if (confirmPassword.value !== password.value) {
    confirmPasswordError.textContent = "Passwords do not match";
    confirmPasswordError.style.display = "block";
    valid = false;
  } else {
    confirmPasswordError.style.display = "none";
  }

  // If valid, redirect to home page
  if (valid) {
    window.location.href = "/"; // Redirect after successful registration
  }
});
