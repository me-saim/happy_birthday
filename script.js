const confettiCanvas = document.getElementById("confetti-canvas");
const ctx = confettiCanvas.getContext("2d");
let confettiPieces = [];
const confettiColors = ["#ffffff", "#ffe0f1", "#ff9bb7", "#ff7aa2", "#ef4b8b"];

const resizeCanvas = () => {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
};

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class ConfettiPiece {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * confettiCanvas.width;
    this.y = Math.random() * -confettiCanvas.height;
    this.w = 6 + Math.random() * 6;
    this.h = 14 + Math.random() * 10;
    this.opacity = 0.6 + Math.random() * 0.4;
    this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    this.xSpeed = -2 + Math.random() * 4;
    this.ySpeed = 2 + Math.random() * 3;
    this.tilt = Math.random() * 360;
    this.tiltSpeed = 0.02 + Math.random() * 0.02;
  }

  update() {
    this.y += this.ySpeed;
    this.x += this.xSpeed;
    this.tilt += this.tiltSpeed;

    if (this.y > confettiCanvas.height + 20) {
      this.reset();
      this.y = -20;
    }
  }

  draw() {
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(this.x, this.y, this.w, this.h, this.tilt, 0, Math.PI * 2);
    ctx.fill();
  }
}

const initConfetti = () => {
  confettiPieces = Array.from({ length: 150 }, () => new ConfettiPiece());
};

const render = () => {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach((piece) => {
    piece.update();
    piece.draw();
  });
  requestAnimationFrame(render);
};

initConfetti();
render();

// Gentle entrance animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

const registerFadeSection = (element) => {
  if (!element) return;
  element.classList.add("fade-section");
  observer.observe(element);
};

const burstConfetti = (originX = confettiCanvas.width / 2, originY = confettiCanvas.height * 0.35) => {
  const burstCount = 90;
  for (let i = 0; i < burstCount; i += 1) {
    const piece = new ConfettiPiece();
    piece.x = originX + (Math.random() - 0.5) * 220;
    piece.y = originY + (Math.random() - 0.5) * 80;
    piece.ySpeed = 3 + Math.random() * 4;
    piece.xSpeed = -3 + Math.random() * 6;
    piece.opacity = 0.7 + Math.random() * 0.3;
    confettiPieces.push(piece);
  }
};

// Carousel logic
const carouselTrack = document.querySelector(".carousel__track");
const carouselCards = Array.from(document.querySelectorAll(".wish-card"));
const prevBtn = document.querySelector(".carousel__btn--prev");
const nextBtn = document.querySelector(".carousel__btn--next");
let currentIndex = 0;

const updateCarousel = () => {
  carouselCards.forEach((card, index) => {
    const offset = (index - currentIndex) * 110;
    card.style.transform = `translateX(${offset}%)`;
  });
};

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + carouselCards.length) % carouselCards.length;
  updateCarousel();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % carouselCards.length;
  updateCarousel();
});

updateCarousel();

// Surprise stars
const surpriseStars = document.querySelectorAll(".surprise__star");
const surpriseMessage = document.getElementById("surprise-message");
const modal = document.getElementById("modal");
const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");
const modalBody = document.getElementById("modal-body");

const openModal = (message) => {
  modalBody.innerHTML = `<p>${message}</p>`;
  modal.setAttribute("aria-hidden", "false");
};

const closeModal = () => {
  modal.setAttribute("aria-hidden", "true");
};

modalOverlay.addEventListener("click", closeModal);
modalClose.addEventListener("click", closeModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
    closeModal();
  }
});

surpriseStars.forEach((star) => {
  registerFadeSection(star);
  star.addEventListener("click", () => {
    const message = star.dataset.message;
    surpriseMessage.textContent = message;
    openModal(message);
  });
});

// Cake celebration
const cakeSection = document.getElementById("cake");
const cakeButton = document.getElementById("cake-blow");
const cakeScene = document.querySelector(".cake__scene");
const celebrationTitle = document.getElementById("celebration-title");

if (cakeSection && cakeButton && cakeScene) {
  registerFadeSection(cakeScene);
  registerFadeSection(cakeButton);
  cakeButton.addEventListener("click", () => {
    if (cakeSection.classList.contains("is-wish")) return;
    cakeSection.classList.add("is-wish");
    cakeScene.classList.add("is-hidden");
    cakeButton.classList.add("is-hidden");
    burstConfetti(confettiCanvas.width / 2, confettiCanvas.height * 0.25);
    setTimeout(() => burstConfetti(confettiCanvas.width / 2.5, confettiCanvas.height * 0.3), 200);
    setTimeout(() => burstConfetti(confettiCanvas.width * 0.65, confettiCanvas.height * 0.3), 400);
    if (celebrationTitle) {
      celebrationTitle.hidden = false;
      requestAnimationFrame(() => celebrationTitle.classList.add("is-show"));
    }
  });
}

document.querySelectorAll(".note-card, .wish-card").forEach(registerFadeSection);

