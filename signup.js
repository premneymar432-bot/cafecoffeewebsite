// Show/Hide Password

const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        this.classList.remove("fa-eye");
        this.classList.add("fa-eye-slash");
    } else {
        password.type = "password";
        this.classList.remove("fa-eye-slash");
        this.classList.add("fa-eye");
    }

});

// Show/Hide Confirm Password

const toggleConfirm = document.getElementById("toggleConfirm");
const confirmPassword = document.getElementById("confirmPassword");

toggleConfirm.addEventListener("click", function () {

    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        this.classList.remove("fa-eye");
        this.classList.add("fa-eye-slash");
    } else {
        confirmPassword.type = "password";
        this.classList.remove("fa-eye-slash");
        this.classList.add("fa-eye");
    }

});

// Signup

document.getElementById("signupForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    const message = document.getElementById("message");

    if (username === "" || password === "" || confirmPassword === "") {

        message.style.color = "red";
        message.innerHTML = "Please fill all fields.";
        return;

    }

    if (password !== confirmPassword) {

        message.style.color = "red";
        message.innerHTML = "Passwords do not match!";
        return;

    }

    // Save user details
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    message.style.color = "lightgreen";
    message.innerHTML = "✔ Account Created Successfully! Redirecting...";

    setTimeout(function () {
        window.location.href = "index.html";
    }, 2000);

});