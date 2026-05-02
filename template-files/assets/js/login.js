// ===============================
// 📦 Fake Database
// ===============================
let users = JSON.parse(localStorage.getItem("users")) || [];

// ===============================
// DOM Elements
// ===============================
const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register-btn");
const loginBtn = document.querySelector(".login-btn");

const switchToRegister = document.querySelector(".switch-to-register");
const switchToLogin = document.querySelector(".switch-to-login");

const loginForm = document.querySelector(".form-box.login form");
const registerForm = document.querySelector(".form-box.register form");

// ===============================
// Navigation
// ===============================
function redirectToProject() {
  window.location.href = "index.html";
}

const activateRegister = () => container.classList.add("active");
const activateLogin = () => container.classList.remove("active");

registerBtn.addEventListener("click", activateRegister);
loginBtn.addEventListener("click", activateLogin);

if (switchToRegister)
  switchToRegister.addEventListener("click", activateRegister);
if (switchToLogin) switchToLogin.addEventListener("click", activateLogin);

// ===============================
// 🔐 REGISTER
// ===============================
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("registerUsername").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Password Rules
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  if (!passwordPattern.test(password)) {
    alert("Password must be 8+ chars with uppercase, lowercase & number");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  // Check if email exists
  const exists = users.find((u) => u.email === email);

  if (exists) {
    alert("Account already exists!");
    return;
  }

  // Save user
  users.push({ username, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("userNexoraName", username);
  localStorage.setItem("userNexoraEmail", email);

  alert("Account created successfully!");

  // بعد التسجيل → يرجع لوجين
  activateLogin();
});

// ===============================
// 🔑 LOGIN
// ===============================
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value;
  const password = loginForm.querySelector('input[type="password"]').value;

  const userFound = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (!userFound) {
    alert("Invalid username or password");
    return;
  }

  // Save session
  localStorage.setItem("userNexoraName", userFound.username);
  localStorage.setItem("userNexoraEmail", userFound.email);

  redirectToProject();
});

// ===============================
// 💪 Password Strength
// ===============================
const passwordInput = document.getElementById("registerPassword");
const strengthText = document.getElementById("strengthText");

if (passwordInput) {
  passwordInput.addEventListener("input", () => {
    const val = passwordInput.value;

    let strength = "Weak";

    if (val.length >= 8 && /[A-Z]/.test(val) && /\d/.test(val)) {
      strength = "Medium";
    }

    if (
      val.length >= 10 &&
      /[A-Z]/.test(val) &&
      /\d/.test(val) &&
      /[a-z]/.test(val)
    ) {
      strength = "Strong";
    }

    strengthText.innerText = "Strength: " + strength;
  });
}

// ===============================
// 👁️ Toggle Password
// ===============================
const togglePasswords = document.querySelectorAll(".toggle-password");

togglePasswords.forEach((icon) => {
  icon.addEventListener("click", () => {
    const input = icon.parentElement.querySelector("input");

    if (input.type === "password") {
      input.type = "text";
      icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
      input.type = "password";
      icon.classList.replace("fa-eye-slash", "fa-eye");
    }
  });
});
