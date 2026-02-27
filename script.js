const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

function toggleMenu() {
  navLinks.classList.toggle("active");

  // Update aria-expanded for accessibility
  const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
  hamburger.setAttribute("aria-expanded", !isExpanded);
}

// Add click event
hamburger.addEventListener("click", toggleMenu);

const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

function showError(input, message) {
  const errorElement = input.parentElement.querySelector(".error");
  errorElement.textContent = message;
  input.classList.add("error-border");
}

function clearError(input) {
  const errorElement = input.parentElement.querySelector(".error");
  errorElement.textContent = "";
  input.classList.remove("error-border");
}

function isValidEmail(email) {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  return emailPattern.test(email);
}

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Stop default form submission

  let isValid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    isValid = false;
  } else {
    clearError(nameInput);
  }