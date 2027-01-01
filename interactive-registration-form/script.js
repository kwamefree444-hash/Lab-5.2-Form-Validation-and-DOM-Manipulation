// My elements that I will be manipulating 

const form = document.getElementById("registrationForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const passwordError = document.getElementById("passwordError");
const emailError = document.getElementById("emailError");
const usernameError = document.getElementById("usernameError");

// Function's purpose is to check the username and send a message if something's invalid
function validateUsername() {
    if (username.validity.valueMissing) {              // nothing typed
        usernameError.textContent = "Must have a username";
    } else if (username.validity.tooShort) {       // not enough characters
        usernameError.textContent = "Must have a minimum of 5 characters";
    } else {
        usernameError.textContent = "";          // valid, so clear it
    }
}

username.addEventListener("input", validateUsername);


function validateEmail() {
    if (email.validity.valueMissing) {                // nothing typed
        emailError.textContent = "Must have an Email";
    } else if (email.validity.typeMismatch) {         // not shaped like an email
        emailError.textContent = "Email must follow this format name@example.com";
    } else {
        emailError.textContent = "";                // valid, so clear it
    }
}

email.addEventListener("input", validateEmail);
