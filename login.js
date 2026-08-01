// Show / Hide Password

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

// Login Validation

document.getElementById("loginForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    const savedUser = localStorage.getItem("username");
    const savedPass = localStorage.getItem("password");

    const message = document.getElementById("message");

    if (username === savedUser && pass === savedPass) {

        message.style.color = "#7ee11a";
        message.innerHTML = "✔ Login Successful...";

        setTimeout(function () {
            window.location.href = "home.html";
        }, 1200);

    } else {

        message.style.color = "#ff4444";
        message.innerHTML = "❌ Invalid Username or Password";

    }

});