
const signupForm = document.querySelector("#signup-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const ageInput = document.querySelector("#age");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const ageError = document.querySelector("#age-error");
const messageError = document.querySelector("#message-error");

signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Clear previous error messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    // Check name
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required.";
    }

    // Check email
    if (emailInput.value.trim() === "") {
        emailError.textContent = "Email is required.";
    } else if (!emailInput.value.includes("@")) {
        emailError.textContent = "Please enter a valid email address.";
    }

    // Check message
    if (messageInput.value.trim() === "") {
        messageError.textContent = "Message is required.";
    }
});

// Clear errors as the user types
nameInput.addEventListener("input", function() {
    nameError.textContent = "";
});

emailInput.addEventListener("input", function() {
    emailError.textContent = "";
});

messageInput.addEventListener("input", function() {
    messageError.textContent = "";
});
