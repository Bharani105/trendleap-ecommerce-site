const form = document.getElementById('signup-form');
const username = document.getElementById('username');
const password = document.getElementById('password');
const cPassword = document.getElementById('cpass');
const Email = document.getElementById('email');

const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passError');
const confirmError = document.getElementById('cpError');
const EmailError = document.getElementById('emailError');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    usernameError.innerText = "";
    passwordError.innerText = "";
    confirmError.innerText = "";
    EmailError.innerText = "";

    let valid = true;

    const userInput = username.value.trim();
    if (!userInput) {
        usernameError.innerText = "Username should not be empty or contain only spaces";
        valid = false;
    } else if (userInput.length < 3) {
        usernameError.innerText = "Username must be at least 3 characters";
        valid = false;
    } 
    else if (!/^[a-zA-Z0-9_]+$/.test(userInput)) {
        usernameError.innerText = "Username can only contain letters, numbers, and underscores";
        valid = false;
    }else if (userInput.length > 15) {
        usernameError.innerText = "Username must not exceed 15 characters";
        valid = false;
    } 

    // Password validation
    const passwordValue = password.value.trim();
    if (!passwordValue) {
        passwordError.innerText = "Password is required";
        valid = false;
    } else if (passwordValue.length < 8) {
        passwordError.innerText = "Minimum 8 characters required";
        valid = false;
    } else if (passwordValue.length > 12) {
        passwordError.innerText = "Password should not exceed 12 characters";
        valid = false;
    } else if (!/[a-z]/.test(passwordValue)) {
        passwordError.innerText = "Password needs a lowercase letter";
        valid = false;
    } else if (!/[A-Z]/.test(passwordValue)) {
        passwordError.innerText = "Password needs an uppercase letter";
        valid = false;
    } else if (!/[0-9]/.test(passwordValue)) {
        passwordError.innerText = "Password needs a number";
        valid = false;
    } else if (!/[@#$%&]/.test(passwordValue)) {
        passwordError.innerText = "Password needs a special character (@#$%&)";
        valid = false;
    }

    // Confirm password validation
    const confirmValue = cPassword.value.trim();
    if (!confirmValue) {
        confirmError.innerText = "Confirm password is required";
        valid = false;
    } else if (confirmValue !== passwordValue) {
        confirmError.innerText = "Passwords do not match";
        valid = false;
    }

    // Email validation
    const emailValue = Email.value.trim();
    if (!emailValue) {
        EmailError.innerText = "Email is required";
        valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        EmailError.innerText = "Invalid email format";
        valid = false;
    }

    // Store data if valid
    if (valid) {
        const UserData = {
            username: username.value,
            password: password.value,
            cPassword: cPassword.value,
            Email: Email.value,
        };

        localStorage.setItem("signupData", JSON.stringify(UserData));
        alert("Signup is Successful");
        form.reset();
        window.location.href = "index.html";
    }
});
