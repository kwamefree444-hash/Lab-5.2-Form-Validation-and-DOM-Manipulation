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

function validatePassword() {
    if (password.validity.valueMissing) {              // nothing typed
        passwordError.textContent = "Must have a password";
    } else if (password.validity.tooShort) {       // under 8 characters
        passwordError.textContent = "Password must at least be 8 characters";
    } else if (password.validity.patternMismatch) {       // missing upper, lower or number
        passwordError.textContent = "Password must have at least one uppercase, lowercase and one number";
    } else {
        passwordError.textContent = "";                 // valid, so clear it
    }
}

password.addEventListener("input", validatePassword);


function validateConfirmPassword() {
    if (confirmPassword.validity.valueMissing) {                  // nothing typed
        confirmPasswordError.textContent = "Must Confirm Password";
    } else if (confirmPassword.value !== password.value) {   // they don't match
        confirmPasswordError.textContent = "Passwords Don't Match";
    } else {
        confirmPasswordError.textContent = "";                            // valid, so clear it
    }
}

password.addEventListener("input", validateConfirmPassword);
confirmPassword.addEventListener("input", validateConfirmPassword);

// Load a saved username when the page opens
const savedUsername = localStorage.getItem("username");
if (savedUsername) {
    username.value = savedUsername;
}

// Final check when the form is submitted
form.addEventListener("submit", function (event) {
    event.preventDefault();          // stop the page reloading

    // run all four checks so every message shows
    validateUsername();
    validateEmail();
    validatePassword();
    validateConfirmPassword();

    // find the first box whose error span has text in it
    const fields = [username, email, password, confirmPassword];
    const firstInvalid = fields.find(function (field) {
        const errorSpan = document.getElementById(field.id + "Error");
        return errorSpan.textContent !== "";
});

    if (firstInvalid) {
        firstInvalid.focus();       // put the cursor in that box
    } else {
        // everything is valid
        localStorage.setItem("username", username.value);
        alert("Account Created!");
        form.reset();               // empty the form
    }
});   // closes the submit listener