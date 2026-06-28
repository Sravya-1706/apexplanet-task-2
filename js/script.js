// Login Page Password Toggle
const togglePassword = document.getElementById("togglePassword");
const loginPassword = document.getElementById("loginPassword");

if (togglePassword && loginPassword) {
    togglePassword.addEventListener("click", function () {

        if (loginPassword.type === "password") {
            loginPassword.type = "text";
            this.innerHTML = '<i class="bi bi-eye-slash"></i>';
        } else {
            loginPassword.type = "password";
            this.innerHTML = '<i class="bi bi-eye"></i>';
        }

    });
}

// Register Page Password Toggle
const togglePass1 = document.getElementById("togglePass1");
const password = document.getElementById("password");

if (togglePass1 && password) {

    togglePass1.addEventListener("click", function () {

        if (password.type === "password") {
            password.type = "text";
            this.innerHTML = '<i class="bi bi-eye-slash"></i>';
        } else {
            password.type = "password";
            this.innerHTML = '<i class="bi bi-eye"></i>';
        }

    });

}

// Confirm Password Toggle
const togglePass2 = document.getElementById("togglePass2");
const confirmPassword = document.getElementById("confirmPassword");

if (togglePass2 && confirmPassword) {

    togglePass2.addEventListener("click", function () {

        if (confirmPassword.type === "password") {
            confirmPassword.type = "text";
            this.innerHTML = '<i class="bi bi-eye-slash"></i>';
        } else {
            confirmPassword.type = "password";
            this.innerHTML = '<i class="bi bi-eye"></i>';
        }

    });

}

// Registration Form Validation
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Name Validation
        if (name === "") {
            alert("Please enter your full name.");
            return;
        }

        // Username Validation
        if (username === "") {
            alert("Please enter a username.");
            return;
        }

        // Email Validation
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!email.match(emailPattern)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Phone Validation
        const phonePattern = /^[0-9]{10}$/;

        if (!phone.match(phonePattern)) {
            alert("Phone number must contain exactly 10 digits.");
            return;
        }

        // Password Validation
        if (password.length < 8) {
            alert("Password must be at least 8 characters long.");
            return;
        }

        // Confirm Password
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        alert("Registration Successful!");

        registerForm.reset();

    });

}

// AJAX Username Check

const username = document.getElementById("username");

if (username) {

    username.addEventListener("keyup", function () {

        let user = this.value;

        if (user.length == 0) {
            document.getElementById("usernameMsg").innerHTML = "";
            return;
        }

        fetch("php/check_user.php?username=" + user)
            .then(response => response.text())
            .then(data => {

                const msg = document.getElementById("usernameMsg");

                msg.innerHTML = data;

                if (data.includes("exists")) {
                    msg.style.color = "red";
                } else {
                    msg.style.color = "green";
                }

            });

    });

}