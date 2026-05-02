console.log("Dashboard JS Loaded");

// === Charts ===
Chart.defaults.color = "#64748b";
const revenueCtx = document.getElementById("revenueChart").getContext("2d");
new Chart(revenueCtx, {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue",
        data: [1200, 1900, 3000, 5000, 7000, 12340],
        borderColor: "#2563eb",
        backgroundColor: "rgba(37,99,235,0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  },
  options: { responsive: true, maintainAspectRatio: false },
});

const usageCtx = document.getElementById("usageChart").getContext("2d");
new Chart(usageCtx, {
  type: "bar",
  data: {
    labels: ["AI", "Rec", "Img", "Other"],
    datasets: [
      {
        label: "Usage",
        data: [80, 50, 100, 60],
        backgroundColor: "#3b82f6",
        borderRadius: 10,
      },
    ],
  },
  options: { responsive: true, maintainAspectRatio: false },
});

// === Theme Toggle ===
const themeBtn = document.getElementById("themeToggle");
const currentTheme = localStorage.getItem("theme");
if (currentTheme === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// === Language Toggle ===
const langBtn = document.getElementById("langToggle");

langBtn.addEventListener("click", () => {
  const currentLang = document.documentElement.getAttribute("lang");
  const newLang = currentLang === "ar" ? "en" : "ar";

  document.documentElement.setAttribute("lang", newLang);
  document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
    el.textContent =
      newLang === "ar"
        ? el.getAttribute("data-ar")
        : el.getAttribute("data-en");
  });

  const searchInput = document.getElementById("projectSearch");
  if (searchInput) {
    searchInput.placeholder =
      newLang === "ar"
        ? searchInput.getAttribute("data-ar")
        : searchInput.getAttribute("data-en");
  }
});
// === Search ===
const searchInput = document.getElementById("projectSearch");
searchInput.addEventListener("input", () => {
  const filter = searchInput.value.toLowerCase();
  document.querySelectorAll("#projects tbody tr").forEach((row) => {
    row.style.display = row.textContent.toLowerCase().includes(filter)
      ? ""
      : "none";
  });
});
const isDark = document.body.classList.contains("dark");
Chart.defaults.color = isDark ? "#94a3b8" : "#64748b";


const navLinks = document.querySelectorAll(".sidebar-nav a");
const currentPath = window.location.pathname;
navLinks.forEach((link) => {
  if (link.getAttribute("href") === currentPath) {
    link.classList.add("active");
  }
});

document.querySelectorAll(".progress-ring__fill").forEach(circle => {
    const percent = circle.parentElement.parentElement
        .querySelector(".progress-label").innerText.replace("%", "");

    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = circumference;

    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
});

// === User Profile Display ===
// نستخدم DOMContentLoaded لضمان تحميل العناصر قبل محاولة تغييرها
document.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('userNexoraName');
    const userDisplay = document.getElementById("user-display");
    const userAvatar = document.getElementById("user-avatar");

    if (savedName) {
        // تحديث الاسم
        if (userDisplay) {
            userDisplay.innerText = savedName;
        }
        
        // تحديث الصورة
        if (userAvatar) {
            userAvatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(savedName)}&background=random`;
        }
    }
});