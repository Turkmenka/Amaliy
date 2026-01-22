// ===== Sign Up =====
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("message");

    // Parol mosligini tekshirish
    if (password !== confirmPassword) {
        message.textContent = "Parollar mos kelmayapti!";
        return;
    }

    // LocalStorage dan foydalanuvchilarni olish
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Foydalanuvchi allaqachon mavjudligini tekshirish
    const userExist = users.find(u => u.username === username);
    if (userExist) {
        message.textContent = "Foydalanuvchi allaqachon mavjud!";
        return;
    }

    // Yangi foydalanuvchi qo‘shish
    users.push({username, password});
    localStorage.setItem("users", JSON.stringify(users));

    // Dashboard ga yo‘naltirish
    localStorage.setItem("currentUser", username);
    window.location.href = "dashboard.html";
    });
}

// ===== Login =====
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        message.textContent = "Username yoki parol noto‘g‘ri!";
        return;
    }

    // Dashboard ga yo‘naltirish
    localStorage.setItem("currentUser", username);
    window.location.href = "dashboard.html";
    });
}

// ===== Dashboard =====
const userDisplay = document.getElementById("userDisplay");
const logoutBtn = document.getElementById("logoutBtn");

if (userDisplay) {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
    // Agar login bo‘lmagan bo‘lsa login sahifasiga yo‘naltirish
    window.location.href = "index.html";
    } else {
    userDisplay.textContent = currentUser;
    }
}

// ===== Logout =====
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
    });
}
