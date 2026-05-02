/* ==========================================
   SELECTORS
   ========================================== */
const darkToggle = document.getElementById("darkModeToggle");
const rtlToggle = document.getElementById("rtlToggle");
const saveBtn = document.getElementById("saveSettings");

const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const profileInput = document.getElementById("profileImage");
const previewImage = document.getElementById("previewImage");

const toast = document.getElementById("toast");

/* ==========================================
   INITIALIZE & LOAD DATA
   ========================================== */
document.addEventListener("DOMContentLoaded", () => {
    loadSettings();
});

function loadSettings() {
    // 1. Theme (Dark/Light)
    const savedTheme = localStorage.getItem("theme") || "light";
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        darkToggle.checked = true;
    }

    // 2. Language & Direction
    const savedLang = localStorage.getItem("lang") || "en";
    if (savedLang === "ar") {
        document.body.dir = "rtl";
        rtlToggle.checked = true;
    } else {
        document.body.dir = "ltr";
    }

    // 3. User Information
     usernameInput.value = localStorage.getItem("userNexoraName") || "";
    emailInput.value = localStorage.getItem("userNexoraEmail") || "";
    // 4. Profile Picture
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) {
        previewImage.src = savedImage;
    } else {
        // صورة افتراضية في حال عدم وجود صورة
        previewImage.src = "https://ui-avatars.com/api/?name=User&background=6366f1&color=fff";
    }
}

/* ==========================================
   SAVE SETTINGS LOGIC
   ========================================== */
saveBtn.addEventListener("click", () => {
    // تأثير التحميل (Premium Loading Effect)
    const originalContent = saveBtn.innerHTML;
    saveBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Saving...`;
    saveBtn.style.opacity = "0.7";
    saveBtn.style.pointerEvents = "none";

    // محاكاة تأخير بسيط للعملية (Simulating Network/Processing)
    setTimeout(() => {
        // حفظ الثيم
        if (darkToggle.checked) {
            document.body.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.body.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }

        // حفظ الاتجاه (RTL/LTR)
        if (rtlToggle.checked) {
            document.body.dir = "rtl";
            localStorage.setItem("lang", "ar");
        } else {
            document.body.dir = "ltr";
            localStorage.setItem("lang", "en");
        }

        // حفظ البيانات النصية
        localStorage.setItem("username", usernameInput.value);
        localStorage.setItem("email", emailInput.value);

        // إعادة شكل الزرار وإظهار التنبيه
        saveBtn.innerHTML = `<span>Changes Saved</span> <i class="fa-solid fa-check-double"></i>`;
        saveBtn.style.background = "#10b981"; // تغيير اللون للأخضر مؤقتاً
        
        showToast("Settings updated successfully! ✨");

        // إرجاع الزرار لحالته الأصلية بعد ثانيتين
        setTimeout(() => {
            saveBtn.innerHTML = originalContent;
            saveBtn.style.opacity = "1";
            saveBtn.style.pointerEvents = "all";
            saveBtn.style.background = ""; // يرجع للون الـ CSS الأصلي
        }, 2000);

    }, 1000);
});

/* ==========================================
   PROFILE IMAGE HANDLING
   ========================================== */
profileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // التحقق من حجم الملف (اختياري للـ Premium Feel)
    if (file.size > 2 * 1024 * 1024) {
        showToast("Image too large! Max 2MB allowed.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        const base64Image = event.target.result;
        previewImage.src = base64Image;
        localStorage.setItem("profileImage", base64Image);
        showToast("Profile picture updated! 📸");
    };

    reader.readAsDataURL(file);
});

/* ==========================================
   UI UTILITIES (Toast & More)
   ========================================== */
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    // إخفاء التنبيه بعد 3 ثوانٍ
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// إضافة اختصار لوحة مفاتيح للحفظ (Ctrl + S) لزيادة الاحترافية
document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        saveBtn.click();
    }
});

// لو ضفت ID للزرار مثلا id="backBtn"
document.querySelector('.back-home-btn').addEventListener('click', (e) => {
    // لو عايز يرجع لورا في التاريخ (Back)
    // window.history.back(); 
});

document.addEventListener("DOMContentLoaded", () => {
    const username = localStorage.getItem("userNexoraName");
    const email = localStorage.getItem("userNexoraEmail");

    const userNameEl = document.getElementById("settings-username");
    const userEmailEl = document.getElementById("settings-email");

    if (username && userNameEl) {
        userNameEl.innerText = username;
    }

    if (email && userEmailEl) {
        userEmailEl.innerText = email;
    }
});

document.getElementById("changePasswordBtn").addEventListener("click", () => {

    const current = document.getElementById("currentPassword").value;
    const newPass = document.getElementById("newPassword").value;
    const confirm = document.getElementById("confirmNewPassword").value;

    let users = JSON.parse(localStorage.getItem("users"));

    if (!users || !Array.isArray(users)) {
        alert("No users found ❌");
        return;
    }

    const username = localStorage.getItem("userNexoraName");

    const userIndex = users.findIndex(u => u.username === username);

    if (userIndex === -1) {
        alert("User not found ❌");
        return;
    }

    // check current password
    if (users[userIndex].password !== current) {
        alert("Wrong current password ❌");
        return;
    }

    // validation
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!pattern.test(newPass)) {
        alert("Weak password ❌");
        return;
    }

    if (newPass !== confirm) {
        alert("Passwords not match ❌");
        return;
    }

    // update password
    users[userIndex].password = newPass;

    localStorage.setItem("users", JSON.stringify(users));

    alert("Password updated ✅");

});

const notificationsToggle = document.getElementById("notificationsToggle");

// load الحالة
if (localStorage.getItem("notifications") === "true") {
    notificationsToggle.checked = true;
}

// حفظ الحالة
notificationsToggle.addEventListener("change", () => {
    localStorage.setItem("notifications", notificationsToggle.checked);
});

document.querySelectorAll('.toggle-password').forEach(item => {
    item.addEventListener('click', function() {
        // الوصول لحقل الإدخال الموجود قبل الأيقونة مباشرة
        const input = this.parentElement.querySelector('.password-input');
        
        // تبديل نوع الـ input
        if (input.type === 'password') {
            input.type = 'text';
            this.classList.replace('fa-eye', 'fa-eye-slash'); // تغيير شكل الأيقونة
        } else {
            input.type = 'password';
            this.classList.replace('fa-eye-slash', 'fa-eye'); // إعادة شكل الأيقونة
        }
    });
});