const kunciPenyimpanan = "xenarent-pesanan";
const persenDiskon = 10;
const minimalHariDiskon = 7;
const batasKeterangan = 200;
const daftarKolom = ["nama", "email", "telepon", "kendaraan", "tanggal", "durasi", "keterangan"];
const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const polaTelepon = /^(08|\+628)\d+$/;
const formPemesanan = document.querySelector("#form-pemesanan");
let daftarKendaraan = [];
let daftarPesanan = [];
let filterAktif = "semua";

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function kapital(teks) {
  return teks.charAt(0).toUpperCase() + teks.slice(1);
}

function hariIni() {
  const sekarang = new Date();
  const tahun = sekarang.getFullYear();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const tanggal = String(sekarang.getDate()).padStart(2, "0");
  return tahun + "-" + bulan + "-" + tanggal;
}

function formatTanggal(teks) {
  const tanggal = new Date(teks + "T00:00:00");
  return tanggal.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

function buatElemen(tag, kelas, teks) {
  const elemen = document.createElement(tag);
  if (kelas) {
    elemen.className = kelas;
  }
  if (teks !== undefined) {
    elemen.textContent = teks;
  }
  return elemen;
}

function cariKendaraan(id) {
  let hasil = null;
  for (const kendaraan of daftarKendaraan) {
    if (kendaraan.id === id) {
      hasil = kendaraan;
      break;
    }
  }
  return hasil;
}

function hitungTotal(tarif, durasi) {
  const subtotal = tarif * durasi;
  let diskon = 0;
  if (durasi >= minimalHariDiskon) {
    diskon = subtotal * persenDiskon / 100;
  } else {
    diskon = 0;
  }
  return { subtotal: subtotal, diskon: diskon, total: subtotal - diskon };
}

function buatKartu(kendaraan) {
  const kartu = buatElemen("article", "kartu jenis-" + kendaraan.jenis);
  const gambar = buatElemen("img", "kartu-gambar");
  gambar.setAttribute("src", kendaraan.gambar);
  gambar.setAttribute("alt", "Foto " + kendaraan.nama);
  gambar.setAttribute("loading", "lazy");
  const isi = buatElemen("div", "kartu-isi");
  const teksStatus = kendaraan.tersedia ? "Tersedia" : "Disewa";
  const kelasStatus = kendaraan.tersedia ? "badge badge-tersedia" : "badge badge-disewa";
  const tombol = buatElemen("button", "tombol tombol-filled tombol-pesan", "Pesan");
  tombol.setAttribute("type", "button");
  tombol.setAttribute("data-id", kendaraan.id);
  if (!kendaraan.tersedia) {
    kartu.classList.add("tidak-tersedia");
    tombol.disabled = true;
  }
  isi.appendChild(buatElemen("span", kelasStatus, teksStatus));
  isi.appendChild(buatElemen("h3", "kartu-judul", kendaraan.nama));
  isi.appendChild(buatElemen("p", "kartu-jenis", kapital(kendaraan.jenis)));
  isi.appendChild(buatElemen("p", "kartu-spek", kendaraan.kapasitas + " penumpang, " + kendaraan.transmisi));
  isi.appendChild(buatElemen("p", "kartu-tarif", formatRupiah(kendaraan.tarif) + " / hari"));
  isi.appendChild(tombol);
  kartu.appendChild(gambar);
  kartu.appendChild(isi);
  return kartu;
}

function tampilkanKatalog() {
  const grid = document.querySelector("#grid-katalog");
  grid.textContent = "";
  for (const kendaraan of daftarKendaraan) {
    if (filterAktif !== "semua" && kendaraan.jenis !== filterAktif) {
      continue;
    }
    grid.appendChild(buatKartu(kendaraan));
  }
  if (grid.children.length === 0) {
    grid.appendChild(buatElemen("p", "info-data", "Tidak ada kendaraan untuk jenis ini."));
  }
  document.dispatchEvent(new CustomEvent("katalogdirender"));
}

function isiPilihanKendaraan() {
  const pilihan = document.querySelector("#kendaraan");
  while (pilihan.options.length > 1) {
    pilihan.remove(1);
  }
  daftarKendaraan.forEach(function (kendaraan) {
    const opsi = document.createElement("option");
    opsi.value = kendaraan.id;
    opsi.textContent = kendaraan.nama + " - " + formatRupiah(kendaraan.tarif) + "/hari" + (kendaraan.tersedia ? "" : " (Disewa)");
    if (!kendaraan.tersedia) {
      opsi.setAttribute("disabled", "");
    }
    pilihan.appendChild(opsi);
  });
}

function setKendaraan(data) {
  daftarKendaraan = data;
  tampilkanKatalog();
  isiPilihanKendaraan();
  perbaruiEstimasi();
}

function ambilNilaiForm() {
  const nilai = {};
  for (const kolom of daftarKolom) {
    nilai[kolom] = formPemesanan.elements[kolom].value;
  }
  return nilai;
}

function validasiForm(nilai) {
  const galat = {};
  const nama = nilai.nama.trim();
  const email = nilai.email.trim();
  const telepon = nilai.telepon.trim();
  if (nama === "") {
    galat.nama = "Nama lengkap wajib diisi.";
  } else if (nama.length < 3) {
    galat.nama = "Nama minimal 3 karakter.";
  }
  if (email === "") {
    galat.email = "Email wajib diisi.";
  } else if (!polaEmail.test(email)) {
    galat.email = "Format email tidak valid. Contoh: nama@email.com.";
  }
  const jumlahDigit = telepon.replace("+", "").length;
  if (telepon === "") {
    galat.telepon = "Nomor telepon wajib diisi.";
  } else if (!polaTelepon.test(telepon)) {
    galat.telepon = "Nomor harus diawali 08 atau +628 dan hanya berisi angka.";
  } else if (jumlahDigit < 10 || jumlahDigit > 14) {
    galat.telepon = "Nomor telepon harus 10 sampai 14 digit.";
  }
  if (nilai.kendaraan === "") {
    galat.kendaraan = "Pilih kendaraan terlebih dahulu.";
  } else {
    const kendaraan = cariKendaraan(Number(nilai.kendaraan));
    if (kendaraan === null) {
      galat.kendaraan = "Kendaraan tidak ditemukan.";
    } else if (!kendaraan.tersedia) {
      galat.kendaraan = "Kendaraan ini sedang disewa. Pilih kendaraan lain.";
    }
  }
  if (nilai.tanggal === "") {
    galat.tanggal = "Tanggal mulai wajib diisi.";
  } else if (nilai.tanggal < hariIni()) {
    galat.tanggal = "Tanggal mulai tidak boleh sebelum hari ini.";
  }
  const durasi = Number(nilai.durasi);
  if (nilai.durasi === "") {
    galat.durasi = "Durasi sewa wajib diisi.";
  } else if (!Number.isInteger(durasi) || durasi < 1 || durasi > 30) {
    galat.durasi = "Durasi harus berupa angka bulat 1 sampai 30 hari.";
  }
  if (nilai.keterangan.length > batasKeterangan) {
    galat.keterangan = "Keterangan maksimal " + batasKeterangan + " karakter.";
  }
  return { valid: Object.keys(galat).length === 0, galat: galat };
}

function tampilkanGalat(galat) {
  for (const kolom of daftarKolom) {
    const pesan = galat[kolom] || "";
    const masukan = formPemesanan.elements[kolom];
    document.querySelector("#error-" + kolom).textContent = pesan;
    masukan.classList.toggle("tidak-valid", pesan !== "");
    masukan.setAttribute("aria-invalid", pesan !== "");
  }
}

function perbaruiEstimasi() {
  const kendaraan = cariKendaraan(Number(formPemesanan.elements.kendaraan.value));
  const durasi = Number(formPemesanan.elements.durasi.value);
  const tarif = kendaraan ? kendaraan.tarif : 0;
  const hari = Number.isInteger(durasi) && durasi > 0 ? durasi : 0;
  const biaya = hitungTotal(tarif, hari);
  document.querySelector("#est-tarif").textContent = formatRupiah(tarif);
  document.querySelector("#est-durasi").textContent = hari + " hari";
  document.querySelector("#est-diskon").textContent = "- " + formatRupiah(biaya.diskon);
  document.querySelector("#est-total").textContent = formatRupiah(biaya.total);
}

function perbaruiHitungKarakter() {
  const panjang = formPemesanan.elements.keterangan.value.length;
  const penghitung = document.querySelector("#jumlah-karakter");
  penghitung.textContent = panjang;
  penghitung.style.color = panjang > batasKeterangan ? "var(--error)" : "";
}

function tampilkanSnackbar(pesan, jenis) {
  const bar = buatElemen("div", "snackbar snackbar-" + jenis, pesan);
  bar.setAttribute("role", "status");
  document.body.appendChild(bar);
  requestAnimationFrame(function () {
    bar.classList.add("tampil");
  });
  setTimeout(function () {
    bar.classList.remove("tampil");
    setTimeout(function () {
      bar.remove();
    }, 300);
  }, 3000);
}

function muatPesanan() {
  try {
    const tersimpan = JSON.parse(localStorage.getItem(kunciPenyimpanan));
    return Array.isArray(tersimpan) ? tersimpan : [];
  } catch (galat) {
    return [];
  }
}

function simpanPesanan() {
  try {
    localStorage.setItem(kunciPenyimpanan, JSON.stringify(daftarPesanan));
  } catch (galat) {
    tampilkanSnackbar("Penyimpanan lokal tidak tersedia.", "error");
  }
}

function tampilkanPesanan() {
  const badan = document.querySelector("#isi-tabel");
  let totalNilai = 0;
  badan.textContent = "";
  if (daftarPesanan.length === 0) {
    const barisKosong = buatElemen("tr");
    const selKosong = buatElemen("td", "kosong", "Belum ada pesanan. Isi formulir untuk membuat pesanan pertama.");
    selKosong.setAttribute("colspan", "7");
    barisKosong.appendChild(selKosong);
    badan.appendChild(barisKosong);
  }
  daftarPesanan.forEach(function (pesanan, indeks) {
    const baris = buatElemen("tr");
    const tombol = buatElemen("button", "tombol tombol-danger tombol-hapus", "Hapus");
    const selAksi = buatElemen("td");
    tombol.setAttribute("type", "button");
    tombol.setAttribute("data-id", pesanan.id);
    selAksi.appendChild(tombol);
    baris.appendChild(buatElemen("td", "", indeks + 1));
    baris.appendChild(buatElemen("td", "", pesanan.nama));
    baris.appendChild(buatElemen("td", "", pesanan.kendaraan));
    baris.appendChild(buatElemen("td", "", formatTanggal(pesanan.tanggal)));
    baris.appendChild(buatElemen("td", "", pesanan.durasi + " hari"));
    baris.appendChild(buatElemen("td", "", formatRupiah(pesanan.total)));
    baris.appendChild(selAksi);
    badan.appendChild(baris);
    totalNilai += pesanan.total;
  });
  document.querySelector("#ringkasan-jumlah").textContent = daftarPesanan.length;
  document.querySelector("#ringkasan-total").textContent = formatRupiah(totalNilai);
}

function hapusPesanan(id) {
  daftarPesanan = daftarPesanan.filter(function (pesanan) {
    return pesanan.id !== id;
  });
  simpanPesanan();
  tampilkanPesanan();
  tampilkanSnackbar("Pesanan berhasil dihapus.", "sukses");
}

function prosesPemesanan(event) {
  event.preventDefault();
  const nilai = ambilNilaiForm();
  const hasil = validasiForm(nilai);
  tampilkanGalat(hasil.galat);
  if (!hasil.valid) {
    tampilkanSnackbar("Periksa kembali isian formulir.", "error");
    return;
  }
  const kendaraan = cariKendaraan(Number(nilai.kendaraan));
  const durasi = Number(nilai.durasi);
  const biaya = hitungTotal(kendaraan.tarif, durasi);
  daftarPesanan.push({
    id: Date.now(),
    nama: nilai.nama.trim(),
    email: nilai.email.trim(),
    telepon: nilai.telepon.trim(),
    kendaraan: kendaraan.nama,
    tanggal: nilai.tanggal,
    durasi: durasi,
    total: biaya.total,
    keterangan: nilai.keterangan.trim()
  });
  simpanPesanan();
  tampilkanPesanan();
  formPemesanan.reset();
  tampilkanGalat({});
  perbaruiEstimasi();
  perbaruiHitungKarakter();
  tampilkanSnackbar("Pesanan berhasil dikirim.", "sukses");
}

function pilihFilter(chip) {
  document.querySelectorAll(".chip").forEach(function (item) {
    const aktif = item === chip;
    item.classList.toggle("aktif", aktif);
    item.setAttribute("aria-pressed", aktif);
  });
  filterAktif = chip.dataset.jenis;
  tampilkanKatalog();
}

document.querySelectorAll(".chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    pilihFilter(chip);
  });
});

formPemesanan.addEventListener("submit", prosesPemesanan);
formPemesanan.elements.kendaraan.addEventListener("change", perbaruiEstimasi);
formPemesanan.elements.durasi.addEventListener("input", perbaruiEstimasi);
formPemesanan.elements.keterangan.addEventListener("keyup", perbaruiHitungKarakter);
formPemesanan.elements.tanggal.setAttribute("min", hariIni());
document.querySelector("#tahun").textContent = new Date().getFullYear();
daftarPesanan = muatPesanan();
tampilkanPesanan();
perbaruiEstimasi();
