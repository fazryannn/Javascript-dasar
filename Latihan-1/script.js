// ==========================================================
// script.js - JavaScript dasar: Compiler & Interpreter
// ==========================================================


// ---------- 1. console.log ----------
// Menampilkan pesan di Console browser (tekan F12, buka tab Console).
// Pesan ini muncul karena interpreter JavaScript di browser
// membaca dan menjalankan file ini.
console.log("Halo dari JavaScript! Pesan ini dijalankan oleh JavaScript engine.");


// ---------- 2. Mengambil elemen HTML ----------
// document.getElementById mencari elemen berdasarkan id-nya.
const layarInterpreter = document.getElementById("layar-interpreter");
const layarCompiler = document.getElementById("layar-compiler");
const tombolInterpreter = document.getElementById("btn-interpreter");
const tombolCompiler = document.getElementById("btn-compiler");
const tombolReset = document.getElementById("btn-reset");


// ---------- 3. Data simulasi ----------
// Setiap langkah berisi [teks yang ditampilkan, jenis warnanya].

// Interpreter: membaca dan menjalankan baris demi baris
const langkahInterpreter = [
    ["Membaca baris 1...", "info"],
    ["Halo", "ok"],
    ["Membaca baris 2...", "info"],
    ["Belajar JavaScript", "ok"],
    ["Membaca baris 3...", "info"],
    ["ERROR: kurung penutup ) hilang", "err"],
    ["Program berhenti. Baris 4 tidak dijalankan.", "err"]
];

// Compiler: memeriksa SEMUA baris dulu sebelum menjalankan apa pun
const langkahCompiler = [
    ["Memeriksa seluruh program...", "info"],
    ["Baris 1: oke", "info"],
    ["Baris 2: oke", "info"],
    ["Baris 3: ERROR, kurung penutup ) hilang", "err"],
    ["Kompilasi gagal. Program tidak dijalankan.", "err"],
    ["Tidak ada output.", "err"]
];


// ---------- 4. Fungsi ----------

// Daftar timer yang sedang berjalan, supaya bisa dibatalkan saat "Ulangi"
let daftarTimer = [];

// Menambahkan satu baris tulisan ke layar
function tulis(layar, teks, kelas) {
    const baris = document.createElement("div");   // buat elemen <div> baru
    baris.textContent = teks;                      // isi dengan teks
    baris.className = kelas;                       // beri warna (info, ok, err)
    layar.appendChild(baris);                      // masukkan ke layar
}

// Menampilkan langkah-langkah satu per satu dengan jeda 0,7 detik
function jalankan(layar, langkah) {
    langkah.forEach(function (item, urutan) {
        const timer = setTimeout(function () {
            tulis(layar, item[0], item[1]);
        }, urutan * 700);
        daftarTimer.push(timer);
    });
}


// ---------- 5. Event: aksi saat tombol diklik ----------

tombolInterpreter.addEventListener("click", function () {
    tombolInterpreter.disabled = true;          // cegah diklik dua kali
    jalankan(layarInterpreter, langkahInterpreter);
});

tombolCompiler.addEventListener("click", function () {
    tombolCompiler.disabled = true;
    jalankan(layarCompiler, langkahCompiler);
});

tombolReset.addEventListener("click", function () {
    // batalkan semua timer yang masih berjalan
    daftarTimer.forEach(function (timer) {
        clearTimeout(timer);
    });
    daftarTimer = [];

    // kosongkan layar dan aktifkan lagi tombolnya
    layarInterpreter.textContent = "";
    layarCompiler.textContent = "";
    tombolInterpreter.disabled = false;
    tombolCompiler.disabled = false;
});