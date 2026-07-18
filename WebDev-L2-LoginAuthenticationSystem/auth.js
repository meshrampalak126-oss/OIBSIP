// ======================================
// TaskAuth Authentication System
// Author : Palak Meshram
// ======================================

// ---------- Register ----------

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {

            alert("Passwords do not match.");
            return;

        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const exists = users.find(user => user.email === email);

        if (exists) {

            alert("Email already registered.");
            return;

        }

        users.push({

            name,
            email,
            password

        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful!");

        window.location.href = "index.html";

    });

}

// ---------- Login ----------

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(

            user =>
                user.email === email &&
                user.password === password

        );

        if (!user) {

            alert("Invalid Email or Password.");

            return;

        }

        localStorage.setItem("loggedInUser", JSON.stringify(user));

        window.location.href = "dashboard.html";

    });

}

// ---------- Dashboard ----------

if (window.location.pathname.includes("dashboard.html")) {

    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!user) {

        window.location.href = "index.html";

    }

    else {

        document.getElementById("userName").textContent = user.name;

        document.getElementById("profileName").textContent = user.name;

        document.getElementById("profileEmail").textContent = user.email;

    }

}

// ---------- Logout ----------

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("loggedInUser");

        window.location.href = "index.html";

    });

}