// 1. PEGA AQUÍ EL ENLACE DE TU CARPETA DE GOOGLE DRIVE
const ENLACE_CARPETA_ORIGINAL = "https://drive.google.com/drive/folders/1U1T9Nvb7O_rhltNP-jv31WKQ8AuPFFbf?usp=sharing";

// 2. LISTA DE FOTOS (sin "Listos para el Paseo", con las 10 anteriores + IMG-20261206-WA0328.jpg)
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
    titulo: "Dulces Bastones",
    thumb: "fotos/IMG-20261206-WA0318.jpg",
    full: "fotos/IMG-20261206-WA0318.jpg",
    archivo: "Dulces-Bastones.jpg"
  },
  {
    titulo: "Puchero de Navidad",
    thumb: "fotos/IMG-20261206-WA0319(1).jpg",
    full: "fotos/IMG-20261206-WA0319(1).jpg",
    archivo: "Puchero-de-Navidad.jpg"
  },
  {
    titulo: "Bajo la Corona",
    thumb: "fotos/IMG-20261206-WA0320.jpg",
    full: "fotos/IMG-20261206-WA0320.jpg",
    archivo: "Bajo-la-Corona.jpg"
  },
  {
    titulo: "Marco de Luces",
    thumb: "fotos/IMG-20261206-WA0322.jpg",
    full: "fotos/IMG-20261206-WA0322.jpg",
    archivo: "Marco-de-Luces.jpg"
  },
  {
    titulo: "Mirada Tierna",
    thumb: "fotos/IMG-20261206-WA0323.jpg",
    full: "fotos/IMG-20261206-WA0323.jpg",
    archivo: "Mirada-Tierna.jpg"
  },
  {
    titulo: "Carcajada Festiva",
    thumb: "fotos/IMG-20261206-WA0327.jpg",
    full: "fotos/IMG-20261206-WA0327.jpg",
    archivo: "Carcajada-Festiva.jpg"
  },
  {
    titulo: "Berrinche entre Luces",
    thumb: "fotos/IMG-20261206-WA0328.jpg",
    full: "fotos/IMG-20261206-WA0328.jpg",
    archivo: "Berrinche-entre-Luces.jpg"
  },
  {
    titulo: "En Brazos de Mamá",
    thumb: "fotos/IMG-20261206-WA0331.jpg",
    full: "fotos/IMG-20261206-WA0331.jpg",
    archivo: "En-Brazos-de-Mama.jpg"
  },
  {
    titulo: "Esfera Roja",
    thumb: "fotos/IMG-20261206-WA0329.jpg",
    full: "fotos/IMG-20261206-WA0329.jpg",
    archivo: "Esfera-Roja.jpg"
  },
  {
    titulo: "Pose de Regalo",
    thumb: "fotos/IMG-20261206-WA0333(1).jpg",
    full: "fotos/IMG-20261206-WA0333(1).jpg",
    archivo: "Pose-de-Regalo.jpg"
  },
  {
    titulo: "Noche de Estrellas",
    thumb: "fotos/IMG-20261206-WA0332.jpg",
    full: "fotos/IMG-20261206-WA0332.jpg",
    archivo: "Noche-de-Estrellas.jpg"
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
const btnDownloadAllTop = document.getElementById("btn-download-all-top");
const btnDownloadAllHero = document.getElementById("btn-download-all-hero");
if (btnDownloadAllTop) btnDownloadAllTop.href = ENLACE_CARPETA_ORIGINAL;
if (btnDownloadAllHero) btnDownloadAllHero.href = ENLACE_CARPETA_ORIGINAL;

// Renderizar la galería de fotos
const grid = document.getElementById("photo-grid");

if (grid) {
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
          Descargar
        </a>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Lógica del visor en pantalla completa (Lightbox)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxDownload = document.getElementById("lightbox-download");
const btnClose = document.getElementById("lightbox-close");
const btnPrev = document.getElementById("lightbox-prev");
const btnNext = document.getElementById("lightbox-next");

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = (index + fotos.length) % fotos.length;
  const foto = fotos[currentIndex];
  if (lightboxImg) {
    lightboxImg.src = foto.full;
    lightboxImg.alt = foto.titulo;
  }
  if (lightboxCaption) lightboxCaption.textContent = foto.titulo;
  if (lightboxDownload) {
    lightboxDownload.href = foto.full;
    lightboxDownload.setAttribute("download", foto.archivo);
  }
  if (lightbox) {
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }
}

function closeLightbox() {
  if (lightbox) {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
}

if (grid) {
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".photo-thumb-btn");
    if (!btn) return;
    openLightbox(Number(btn.dataset.index));
  });
}

if (btnClose) btnClose.addEventListener("click", closeLightbox);
if (btnPrev) btnPrev.addEventListener("click", () => openLightbox(currentIndex - 1));
if (btnNext) btn