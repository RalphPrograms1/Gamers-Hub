// ===================
// Hamburger Menu
// ===================
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
hamburger.addEventListener('click', () => {
  menu.classList.toggle('show');
  hamburger.classList.toggle('active');
});

// ===================
// Typing Effect
// ===================
const typingElement = document.getElementById("typing");
const text = "Welcome to Gamers Hub 🎮";
let index = 0;
let isDeleting = false;

function typeEffect() {
  if (!isDeleting) {
    typingElement.textContent = text.slice(0, index++);
    if (index > text.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typingElement.textContent = text.slice(0, index--);
    if (index < 0) {
      isDeleting = false;
      index = 0;
    }
  }
  setTimeout(typeEffect, isDeleting ? 60 : 120);
}
typeEffect();

// ===================
// Particle Background
// ===================
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let mouse = { x: null, y: null, radius: 120 };

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 1.2;
    this.speedY = (Math.random() - 0.5) * 1.2;
    this.color = Math.random() > 0.5 ? "#ff00ff" : "#00ffff";
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

    // Mouse interaction
    let dx = mouse.x - this.x;
    let dy = mouse.y - this.y;
    let distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < mouse.radius) {
      let angle = Math.atan2(dy, dx);
      let force = (mouse.radius - distance) / mouse.radius;
      this.x -= Math.cos(angle) * force * 5;
      this.y -= Math.sin(angle) * force * 5;
    }
  }
  draw() {
    ctx.shadowBlur = 15;
    ctx.shadowColor = this.color;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
  }
}
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

// ===================
// Music Autoplay + Toggle
// ===================
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

// Try autoplay (muted first)
music.play().catch(() => {
  console.log("Autoplay blocked until user interacts.");
});

// Unmute on first interaction
document.addEventListener("click", () => {
  if (music.muted) {
    music.muted = false;
    music.play();
    musicToggle.textContent = "🔊 Music On";
  }
}, { once: true });

// Toggle button
musicToggle.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    music.muted = false;
    musicToggle.textContent = "🔊 Music On";
  } else {
    music.pause();
    musicToggle.textContent = "🔇 Music Off";
  }
});
