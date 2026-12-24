// 1. PEGA AQUÍ EL ENLACE DE TU CARPETA DE GOOGLE DRIVE
const ENLACE_CARPETA_ORIGINAL = "https://drive.google.com/drive/folders/1U1T9Nvb7O_rhltNP-jv31WKQ8AuPFFbf?usp=sharing";

// 2. LISTA DE FOTOS (usa versión ligera en 'thumb' y original en 'full')
const fotos = [
  {
    titulo: "Sonrisa Navideña",
    thumb: "fotos/IMG-20261206-WA0275.jpg",
    full: "fotos/IMG-20261206-WA0275.jpg",
    archivo: "Sonrisa-Navidena.jpg"
  },
  {
    titulo: "Luces de Navidad",
    thumb: "fotos/IMG-20261206-WA0293.jpg",
    full: "fotos/IMG-20261206-WA0293.jpg",
    archivo: "Luces-de-Navidad.jpg"
  },
  {
    titulo: "Pequeño Reno",
    thumb: "fotos/IMG-20261206-WA0296.jpg",
    full: "fotos/IMG-20261206-WA0296.jpg",
    archivo: "Pequeno-Reno.jpg"
  },
  {
    titulo: "Entre Luces y Sonrisas",
    thumb: "fotos/IMG-20261206-WA0295.jpg",
    full: "fotos/IMG-20261206-WA0295.jpg",
    archivo: "Entre-Luces-y-Sonrisas.jpg"
  },
  {
    titulo: "Pijama de Navidad",
    thumb: "fotos/IMG-20261206-WA0297.jpg",
    full: "fotos/IMG-20261206-WA0297.jpg",
    archivo: "Pijama-de-Navidad.jpg"
  },
  {
    titulo: "Recuerdo Especial",
    thumb: "fotos/IMG-20261206-WA0298.jpg",
    full: "fotos/IMG-20261206-WA0298.jpg",
    archivo: "Recuerdo-Especial.jpg"
  },
  {
    titulo: "Listos para el Paseo",
    thumb: "fotos/IMG-20261206-WA0266.jpg",
    full: "fotos/IMG-20261206-WA0266.jpg",
    archivo: "Listos-para-el-Paseo.jpg"
  },
  {
    titulo: "Paseo Nocturno",
    thumb: "fotos/IMG-20261212-WA0271(1).jpg",
    full: "fotos/IMG-20261212-WA0271(1).jpg",
    archivo: "Paseo-Nocturno.jpg"
  },
  {
    titulo: "Postal para los Abuelos",
    thumb: "fotos/Ultima.jpg",
    full: "fotos/Ultima.jpg",
    archivo: "Postal-Feliz-Navidad.jpg"
  }
];

// Asignar enlaces de la carpeta de Google Drive
document.getElementById("btn-download-all-top").href = ENLACE_CARPETA_ORIGINAL;
document.getElementById("btn-download-all-hero").href = ENLACE_CARPETA_ORIGINAL;

// Renderizar la galería de fotos
const grid = document.getElementById("photo-grid");

fotos.forEach((foto, index) => {
  const card = document.createElement("article");
  card.className = "photo-card";
  card.innerHTML = `
    <button class="photo-thumb-btn" type="button" data-index="${index}" aria-label="Ver ${foto.titulo}">
      <img src="${foto.thumb}" alt="${foto.titulo}" loading="lazy" decoding="async" />
    </button>
    <div class="photo-meta">
      <span class="photo-title">${foto.titulo}</span>
      <a class="btn btn-primary photo-download-btn" href="${foto.full}" download="${foto.archivo}">
        ⬇️ Descargar
      </a>
    </div>
  `;
  grid.appendChild(card);
});

// Lógica del visor en pantalla completa (Lightbox)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxDownload = document.getElementById("lightbox-download");
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = (index + fotos.length) % fotos.length;
  const foto = fotos[currentIndex];
  lightboxImg.src = foto.full;
  lightboxImg.alt = foto.titulo;
  lightboxTitle.textContent = foto.titulo;
  lightboxCounter.textContent = `Foto ${currentIndex + 1} de ${fotos.length}`;
  lightboxDownload.href = foto.full;
  lightboxDownload.download = foto.archivo;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".photo-thumb-btn");
  if (btn) openLightbox(Number(btn.dataset.index));
});

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => openLightbox(currentIndex - 1));
document.getElementById("lightbox-next").addEventListener("click", () => openLightbox(currentIndex + 1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
  if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
});

// Efecto de nieve suave
const snowContainer = document.getElementById("snow-container");
const toggleSnowBtn = document.getElementById("toggle-snow");
let snowEnabled = true;

function createSnowflakes() {
  snowContainer.innerHTML = "";
  if (!snowEnabled) return;

  for (let i = 0; i < 28; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${10 + Math.random() * 14}px`;
    flake.style.opacity = `${0.4 + Math.random() * 0.5}`;
    flake.style.animationDuration = `${7 + Math.random() * 8}s`;
    flake.style.animationDelay = `${Math.random() * 5}s`;
    snowContainer.appendChild(flake);
  }
}

toggleSnowBtn.addEventListener("click", () => {
  snowEnabled = !snowEnabled;
  toggleSnowBtn.textContent = snowEnabled ? "❄️ Nieve: ON" : "❄️ Nieve: OFF";
  createSnowflakes();
});

createSnowflakes();