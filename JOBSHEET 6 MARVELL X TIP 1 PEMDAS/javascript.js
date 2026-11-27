
// Mengambil elemen tombol dark mode
const themeToggle = document.getElementById("themeToggle");

// Mengambil elemen HTML
const htmlElement = document.documentElement;

// Mengambil tema yang tersimpan
let currentTheme = localStorage.getItem("theme") || "light";

// Mengatur tema saat website dibuka
htmlElement.setAttribute("data-bs-theme", currentTheme);

// Mengubah teks tombol sesuai tema
updateThemeButton();

// Fungsi Dark Mode Switcher
themeToggle.addEventListener("click", function () {

    if (currentTheme === "light") {
        currentTheme = "dark";
    } else {
        currentTheme = "light";
    }

    // Mengubah atribut data-bs-theme
    htmlElement.setAttribute("data-bs-theme", currentTheme);

    // Menyimpan tema ke localStorage
    localStorage.setItem("theme", currentTheme);

    // Memperbarui teks tombol
    updateThemeButton();
});

// Fungsi mengubah teks tombol
function updateThemeButton() {
    if (currentTheme === "dark") {
        themeToggle.innerHTML = "☀️ Light Mode";
    } else {
        themeToggle.innerHTML = "🌙 Dark Mode";
    }
}

// Fitur Keranjang Belanja
let cartCount = 0;

const cartButtons = document.querySelectorAll(".add-cart");
const cartCountElement = document.getElementById("cartCount");

cartButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        cartCount++;

        cartCountElement.textContent = cartCount;

        alert("Produk berhasil ditambahkan ke keranjang!");
    });
});

// Tombol keranjang
document.getElementById("cartButton").addEventListener("click", function() {
    alert("Jumlah produk di keranjang: " + cartCount);
});
