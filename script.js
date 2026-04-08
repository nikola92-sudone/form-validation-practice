const form = document.getElementById("validation-form");

const email = document.getElementById("email");
const country = document.getElementById("country");
const postalCode = document.getElementById("postal-code");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

function showError(input, message) {
  const error = input.nextElementSibling;
  error.textContent = message;
  input.classList.add("invalid");
  input.classList.remove("valid");
}

function showSuccess(input) {
    const error = input.nextElementSibling
    error.textContent = ""
    input.classList.add("valid");
    input.classList.remove("invalid");
}

function validateEmail() {
  const value = email.value.trim();

  if (value === "") {
    showError(email, "Email is required");
    return false;
  }

  if (!email.checkValidity()) {
    showError(email, "Please enter a valid email address");
    return false;
  }

  if (!value.endsWith(".com")) {
    showError(email, "Email must end in .com");
    return false;
  }

  showSuccess(email);
  return true;
}

email.addEventListener("input", validateEmail);
email.addEventListener("blur", validateEmail);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const isEmailValid = validateEmail();

  if (isEmailValid) {
    alert("High five! 🖐️");
  }
});