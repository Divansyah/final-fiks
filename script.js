var cards = document.querySelectorAll(".destination-card");
var filterButtons = document.querySelectorAll(".filter");
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");
var searchForm = document.getElementById("searchForm");
var searchInput = document.getElementById("searchInput");
var resultInfo = document.getElementById("resultInfo");
var noResults = document.getElementById("noResults");
var lightbox = document.getElementById("lightbox");
var lightboxImage = document.getElementById("lightboxImage");
var lightboxCaption = document.getElementById("lightboxCaption");
var closeLightboxBtn = document.getElementById("closeLightbox");

var filterAktif = "semua";

for (var i = 0; i < cards.length; i++) {
  var card = cards[i];
  var harga = Number(card.getAttribute("data-price")).toLocaleString("id-ID");
  card.querySelector(".price-value").textContent = "Rp " + harga;
}

function tutupMenu() {
  navLinks.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.textContent = "☰";
}

menuBtn.onclick = function () {
  if (navLinks.classList.contains("is-open")) {
    tutupMenu();
  } else {
    navLinks.classList.add("is-open");
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.textContent = "✕";
  }
};

var menuLinks = navLinks.querySelectorAll("a");
for (var i = 0; i < menuLinks.length; i++) {
  menuLinks[i].onclick = function () {
    tutupMenu();
  };
}

function tampilkanKartu() {
  var kata = searchInput.value.trim().toLowerCase();
  var jumlah = 0;

  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var kategori = card.getAttribute("data-category");
    var isi = card.getAttribute("data-search");

    var cocokFilter = filterAktif === "semua" || kategori === filterAktif;
    var cocokKata = isi.indexOf(kata) !== -1;

    if (cocokFilter && cocokKata) {
      card.hidden = false;
      jumlah = jumlah + 1;
    } else {
      card.hidden = true;
    }
  }

  resultInfo.textContent = "Menampilkan " + jumlah + " destinasi";
  noResults.hidden = jumlah > 0;
}

function tandaiFilter() {
  for (var i = 0; i < filterButtons.length; i++) {
    var tombol = filterButtons[i];

    if (tombol.getAttribute("data-filter") === filterAktif) {
      tombol.classList.add("active");
    } else {
      tombol.classList.remove("active");
    }
  }
}

function cari() {
  filterAktif = "semua";
  tandaiFilter();
  tampilkanKartu();
  document.getElementById("destinasi").scrollIntoView({ behavior: "smooth" });
}

searchInput.oninput = function () {
  tampilkanKartu();
};

searchForm.onsubmit = function (event) {
  event.preventDefault();
  cari();
};

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].onclick = function () {
    filterAktif = this.getAttribute("data-filter");
    searchInput.value = "";
    tandaiFilter();
    tampilkanKartu();
  };
}

var tagButtons = document.querySelectorAll(".tags button");
for (var i = 0; i < tagButtons.length; i++) {
  tagButtons[i].onclick = function () {
    searchInput.value = this.getAttribute("data-search");
    cari();
  };
}

function tutupLightbox() {
  lightbox.classList.remove("is-open");
  document.body.classList.remove("no-scroll");
}

var galleryItems = document.querySelectorAll(".gallery-item");
for (var i = 0; i < galleryItems.length; i++) {
  galleryItems[i].onclick = function () {
    var keterangan = this.getAttribute("data-caption");
    lightboxImage.src = this.getAttribute("data-img");
    lightboxImage.alt = keterangan;
    lightboxCaption.textContent = keterangan;
    lightbox.classList.add("is-open");
    document.body.classList.add("no-scroll");
  };
}

closeLightboxBtn.onclick = function () {
  tutupLightbox();
};

lightbox.onclick = function (event) {
  if (event.target === lightbox) {
    tutupLightbox();
  }
};

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    tutupLightbox();
    tutupMenu();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
