document.addEventListener("DOMContentLoaded", () => {

  /* =====================
     Dark Mode
  ===================== */
  const themeToggle = document.getElementById("themeToggle");

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }

  if (themeToggle) {
    themeToggle.textContent =
      document.body.classList.contains("dark") ? "☀️" : "🌙";

    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      const isDark = document.body.classList.contains("dark");
      themeToggle.textContent = isDark ? "☀️" : "🌙";

      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  }

  /* =====================
     Language
  ===================== */
  const langToggle = document.getElementById("langToggle");
  let currentLang = localStorage.getItem("lang") || "en";

  function applyLanguage(lang) {
    const isArabic = lang === "ar";

    document.body.dir = isArabic ? "rtl" : "ltr";

    document.querySelectorAll("[data-en][data-ar]").forEach(el => {
      const newText = el.getAttribute(`data-${lang}`);

      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.setAttribute("placeholder", newText);
      } else {
        el.textContent = newText;
      }
    });

    localStorage.setItem("lang", lang);
  }

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.textContent = currentLang.toUpperCase();

    langToggle.addEventListener("click", () => {
      document.body.classList.add("no-transition");

      currentLang = currentLang === "en" ? "ar" : "en";
      langToggle.textContent = currentLang.toUpperCase();

      applyLanguage(currentLang);

      setTimeout(() => {
        document.body.classList.remove("no-transition");
      }, 50);
    });
  }

  /* =====================
     Sidebar
  ===================== */
  const toggleSidebar = document.getElementById("toggleSidebar");
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.querySelector(".overlay");

  if (sidebar) sidebar.classList.remove("open");
  document.body.classList.remove("sidebar-open");

  function openSidebar() {
    sidebar.classList.add("open");
    document.body.classList.add("sidebar-open");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    document.body.classList.remove("sidebar-open");
  }

  if (toggleSidebar && sidebar && overlay) {
    toggleSidebar.addEventListener("click", () => {
      sidebar.classList.contains("open")
        ? closeSidebar()
        : openSidebar();
    });

    overlay.addEventListener("click", closeSidebar);
  }

  /* =====================
     Sidebar Active Links
  ===================== */
  const sideLinks = document.querySelectorAll(".sidebar nav a");

  sideLinks.forEach(link => {
    link.addEventListener("click", () => {
      sideLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      closeSidebar();
    });
  });

  /* =====================
     Smooth Scroll
  ===================== */
  document.querySelectorAll('header nav a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* =====================
     Scroll Active Section
  ===================== */
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    sideLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

  /* =====================
     Reveal Animation
  ===================== */
  const reveals = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < windowHeight - 120) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  /* =====================
     Slider
  ===================== */
  const cards = document.querySelectorAll(".testimonial-card");
  const dots = document.querySelectorAll(".dot");

  if (cards.length && dots.length) {
    let currentSlide = 0;

    function showSlide(index) {
      cards.forEach(card => card.classList.remove("active"));
      dots.forEach(dot => dot.classList.remove("active"));

      cards[index].classList.add("active");
      dots[index].classList.add("active");

      currentSlide = index;
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
      });
    });

    setInterval(() => {
      let next = (currentSlide + 1) % cards.length;
      showSlide(next);
    }, 5000);
  }

});



const elements = document.querySelectorAll('.fade-up');

window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add('active');
    }
  });
});


/* =====================
   Logout
===================== */
function logout() {
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location.href = "login.html";
  }, 200);
}
