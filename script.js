//  DATA PLANET
const dataPlanet = {
  "Merkurius": "Merkurius adalah planet terdekat dari Matahari dan yang terkecil di Tata Surya.",
  "Venus": "Venus memiliki suhu permukaan paling panas dan atmosfer tebal berisi karbon dioksida.",
  "Bumi": "Bumi adalah satu-satunya planet yang diketahui memiliki kehidupan dan air dalam bentuk cair.",
  "Mars": "Mars disebut Planet Merah karena permukaannya yang penuh debu besi berwarna kemerahan.",
  "Jupiter": "Jupiter adalah planet terbesar di Tata Surya dengan badai besar seperti Matahari Kecil.",
  "Saturnus": "Saturnus dikenal dengan cincinnya yang indah dan terbuat dari es dan debu.",
  "Uranus": "Uranus berputar miring dan memiliki warna biru kehijauan karena metana di atmosfernya.",
  "Neptunus": "Neptunus adalah planet terjauh dari Matahari dengan angin terkuat di Tata Surya."
};

// FUNGSI TAMPIL INFO PLANET
function tampilInfo(planet) {
  // Update bagian bawah
  document.querySelector("#infoPlanet h3").textContent = planet;
  document.getElementById("deskripsiPlanet").textContent = dataPlanet[planet];

  // Tampilkan modal
  const modal = document.getElementById("modalPlanet");
  const modalTitle = document.getElementById("modalTitle");
  const modalImage = document.getElementById("modalImage");
  const modalDescription = document.getElementById("modalDescription");

  modalTitle.textContent = planet;
  modalDescription.textContent = dataPlanet[planet];

  // Set gambar berdasarkan planet
  const images = {
    "Merkurius": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg",
    "Venus": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg",
    "Bumi": "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
    "Mars": "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg",
    "Jupiter": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg",
    "Saturnus": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
    "Uranus": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg",
    "Neptunus": "https://mmc.tirto.id/image/2019/08/23/nasaaa_ratio-16x9.jpg"
  };
  modalImage.src = images[planet];

  modal.style.display = "block";
}

// FUNGSI TUTUP MODAL
document.addEventListener("DOMContentLoaded", function() {
  const modal = document.getElementById("modalPlanet");
  const closeBtn = document.querySelector(".close");

  closeBtn.onclick = function() {
    modal.style.display = "none";
  };

  window.onclick = function(event) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  };
});

// FUNGSI VALIDASI FORM
function validasiForm() {
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();
  const hasil = document.getElementById("hasilValidasi");

  if (nama === "" || email === "" || pesan === "") {
    hasil.textContent = "⚠️ Semua kolom wajib diisi!";
    hasil.style.color = "red";
    return false;
  }

  // Validasi format email sederhana
  const polaEmail = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(polaEmail)) {
    hasil.textContent = "⚠️ Format email tidak valid!";
    hasil.style.color = "red";
    return false;
  }

  hasil.textContent = "✅ Pesan berhasil dikirim! Terima kasih.";
  hasil.style.color = "lightgreen";
  return false; // tetap di halaman, tidak reload
}
