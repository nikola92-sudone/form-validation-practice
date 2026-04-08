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
  const error = input.nextElementSibling;
  error.textContent = "";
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

function validateCountry() {
  const value = country.value.trim().toLowerCase();

  const validCountries = [
    "australia",
    "united states",
    "canada",
    "united kingdom",
    "new zealand",
    "india"
  ];

  if (value === "") {
    showError(country, "Country is required");
    return false;
  }

  if (!validCountries.includes(value)) {
    showError(country, "Please enter a valid country");
    return false;
  }

  showSuccess(country);
  return true;
}

function validatePostalCode() {
  const value = postalCode.value.trim();

  if (value === "") {
    showError(postalCode, "Postal code is required");
    return false;
  }

  showSuccess(postalCode);
  return true;
}

// THIS WAS MISSING!
function validatePassword() {
  const value = password.value.trim();

  if (value === "") {
    showError(password, "Password is required");
    return false;
  }
  
  if (value.length < 8) {
    showError(password, "Password must be at least 8 characters");
    return false;
  }

  showSuccess(password);
  return true;
}

function validateConfirmPassword() {
  const value = confirmPassword.value.trim();
  const originalPassword = password.value.trim();

  if (value === "") {
    showError(confirmPassword, "Please confirm your password");
    return false;
  }
  if (value !== originalPassword) {
    showError(confirmPassword, "Passwords do not match");
    return false;
  }

  showSuccess(confirmPassword);
  return true;
}

// Event Listeners (Added 'blur' back in so it checks when they click away too!)
email.addEventListener("input", validateEmail);
email.addEventListener("blur", validateEmail);

country.addEventListener("input", validateCountry);
country.addEventListener("blur", validateCountry);

postalCode.addEventListener("input", validatePostalCode);
postalCode.addEventListener("blur", validatePostalCode);

password.addEventListener("input", validatePassword); 
password.addEventListener("blur", validatePassword); 

confirmPassword.addEventListener("input", validateConfirmPassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);


// Submit Check
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const isEmailValid = validateEmail();
  const isCountryValid = validateCountry();
  const isPostalValid = validatePostalCode();
  const isPassValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();

  if (isEmailValid && isCountryValid && isPostalValid && isPassValid && isConfirmValid) {
    alert("High five! 🖐️");
  }
});