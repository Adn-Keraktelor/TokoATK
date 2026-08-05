let jumlahKeranjang = 0;
const namaToko = "TokoATK";

console.log(`Selamat Datang di ${namaToko}!`);
console.log(`Jumlah item di keranjang: ${jumlahKeranjang}`);

// Ambil elemen DOM
const tombolKeranjang = document.querySelector("#tombol-keranjang");
const tombolHamburger = document.querySelector("#tombol-hamburger");
const menuMobile = document.querySelector("#menu-mobile");
const semuaTombolTambah = document.querySelectorAll(".btn-tambah-keranjang");

// Validasi & Listener Tombol Keranjang
if (tombolKeranjang) {
  tombolKeranjang.addEventListener("click", () => {
    console.log("Tombol keranjang diklik!");
  });
} else {
  console.warn("Elemen #tombol-keranjang tidak ditemukan di DOM.");
}

// Validasi & Listener Menu Mobile
if (tombolHamburger && menuMobile) {
  tombolHamburger.addEventListener("click", () => {
    menuMobile.classList.toggle("hidden");
  });
} else {
  console.warn("Elemen #tombol-hamburger atau #menu-mobile tidak ditemukan.");
}

// Fungsi untuk menambah item ke keranjang
if (semuaTombolTambah.length > 0) {
  semuaTombolTambah.forEach((tombol) => {
    tombol.addEventListener("click", () => {
      jumlahKeranjang++;
      console.log(`Item ditambahkan! Jumlah keranjang sekarang: ${jumlahKeranjang}`);
    });
  });
}