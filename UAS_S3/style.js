let kategori = "Semua";

function pilih(nama) {
  kategori = nama;
  tampilkan();
}

function tampilkan() {
  const kata = document.getElementById("cari").value.toLowerCase();
  let adaHasil = false;

  document.querySelectorAll(".item").forEach(function (item) {
    const cocokKategori = kategori === "Semua" || item.dataset.kategori === kategori;
    const cocokKata = item.textContent.toLowerCase().includes(kata);
    const tampil = cocokKategori && cocokKata;
    item.style.display = tampil ? "" : "none";
    if (tampil) adaHasil = true;
  });

  document.getElementById("info").textContent = adaHasil ? "" : "Destinasi tidak ditemukan.";
}

function kirim(event) {
  event.preventDefault();
  alert("Terima kasih! Ini hanya simulasi, data tidak dikirim.");
  event.target.reset();
}