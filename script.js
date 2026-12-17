const slides = [
  {
    src: "assets/slide-1.jpg",
    alt: "Blick über den Schierensee zur reetgedeckten Kate; zwei Kanus liegen am Ufer",
    label: "Ein besonderer Ort am See",
  },
  {
    src: "assets/slide-2.jpg",
    alt: "Schafe und Gäste an einer Wiese am Wasser",
    label: "Ruhe am Ufer",
  },
  {
    src: "assets/slide-3.jpg",
    alt: "Enten am Ufer des Schierensees",
    label: "Leben am Wasser",
  },
  {
    src: "assets/slide-4.jpg",
    alt: "Das Gestüt Schierensee in der Holsteinischen Schweiz",
    label: "Das Gestüt entdecken",
  },
];

const heroImage = document.querySelector(".hero-image");
const heroCaption = document.querySelector(".hero-caption-title");
const slideCounter = document.querySelector(".slide-current");
const waterTint = document.querySelector(".water-tint");
let currentSlide = 0;

function showSlide(index) {
  if (!heroImage || !heroCaption || !slideCounter || !waterTint) return;
  currentSlide = (index + slides.length) % slides.length;
  const slide = slides[currentSlide];
  heroImage.src = slide.src;
  heroImage.alt = slide.alt;
  heroCaption.textContent = slide.label;
  slideCounter.textContent = String(currentSlide + 1);
  const isLakeSlide = currentSlide === 0;
  waterTint.hidden = !isLakeSlide;
}

document.querySelector(".slide-previous")?.addEventListener("click", () => showSlide(currentSlide - 1));
document.querySelector(".slide-next")?.addEventListener("click", () => showSlide(currentSlide + 1));

const menuToggle = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector(".main-navigation");

if (menuToggle && mainNavigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mainNavigation.classList.toggle("is-open", !isOpen);
  });

  mainNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mainNavigation.classList.remove("is-open");
    });
  });
}

document.querySelector("#newsletter-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formNote = document.querySelector("#form-note");
  if (formNote) formNote.textContent = "Danke! Die Anmeldung wird im lokalen Entwurf noch nicht versendet.";
});

showSlide(0);
