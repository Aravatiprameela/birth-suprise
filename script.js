/* PERSONALIZE THIS FILE: edit the names, captions and messages below. */
const PERSONAL = {
 birthdayName: "Chitti",
 senderName: "",
 photoCaptions: [
 "A memory to treasure ✨",
 "One of those happy days",
 "A moment worth keeping",
 ]
};

const photoFiles = [
 "images/photo 1.jpeg",
 "images/photo 2.jpeg",
 "images/photo 3.png"
];

const openButton = document.getElementById("open-surprise");
const birthdaySection = document.getElementById("birthday");
const giftBox = document.getElementById("gift-box");
const giftMessage = document.getElementById("gift-message");
const giftInstruction = document.getElementById("gift-instruction");
const oneMoreButton = document.getElementById("one-more");
const hiddenNote = document.getElementById("hidden-note");
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");

// Keep the name changes in one place.
document.querySelector(".birthday-to").textContent = `DEAR ${PERSONAL.birthdayName.toUpperCase()}`;
document.querySelector(".quote-credit").textContent = `— A WISH FROM ${PERSONAL.senderName.toUpperCase()}`;
document.querySelector(".signature").innerHTML = `With lots of love, <span>${PERSONAL.senderName}</span> ♡`;
document.querySelectorAll(".photo-card").forEach((card, index) => {
 card.querySelector(".photo-caption").textContent = PERSONAL.photoCaptions[index];
});

function showPage(pageId) {
 document.querySelectorAll(".page").forEach(page => {
 page.classList.toggle("active", page.id === pageId);
 });
 window.scrollTo({ top: 0, behavior: "instant" });
}
openButton.addEventListener("click", () => {
 showPage("birthday");
 burstConfetti(150);
});
document.querySelectorAll(".page-next").forEach(button => {
 button.addEventListener("click", () => {
 showPage(button.dataset.next);
 burstConfetti(65);
 });
});

giftBox.addEventListener("click", () => {
 const isOpen = giftBox.classList.toggle("open");
 if (isOpen) {
 giftMessage.hidden = false;
 giftInstruction.textContent = "A LITTLE MESSAGE, JUST FOR YOU";
 burstConfetti(110);
 } else {
 giftMessage.hidden = true;
 giftInstruction.textContent = "TAP THE GIFT TO OPEN";
 }
});

oneMoreButton.addEventListener("click", () => {
 hiddenNote.hidden = false;
 oneMoreButton.textContent = "Surprise revealed ♥";
 oneMoreButton.disabled = true;
 oneMoreButton.style.opacity = ".65";
 burstConfetti(180);
 hiddenNote.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Photo lightbox and slideshow controls.
const cards = [...document.querySelectorAll(".photo-card")];
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
let activePhoto = 0;

function showPhoto(index) {
 activePhoto = (index + photoFiles.length) % photoFiles.length;
 lightboxImage.src = photoFiles[activePhoto];
 lightboxCaption.textContent = PERSONAL.photoCaptions[activePhoto];
}
cards.forEach((card, index) => card.addEventListener("click", () => {
 showPhoto(index);
 lightbox.hidden = false;
}));
document.getElementById("lightbox-close").addEventListener("click", () => lightbox.hidden = true);
document.getElementById("photo-prev").addEventListener("click", () => showPhoto(activePhoto - 1));
document.getElementById("photo-next").addEventListener("click", () => showPhoto(activePhoto + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.hidden = true; });
document.addEventListener("keydown", event => {
 if (lightbox.hidden) return;
 if (event.key === "Escape") lightbox.hidden = true;
 if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
 if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
});

// Lightweight gold confetti animation. No external library required.
let particles = [];
let animationRunning = false;
function resizeCanvas() {
 const ratio = Math.min(window.devicePixelRatio || 1, 2);
 canvas.width = window.innerWidth * ratio;
 canvas.height = window.innerHeight * ratio;
 ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function burstConfetti(amount = 100) {
 const colors = ["#f4dfaa", "#d8b56b", "#b88b3e", "#fff3cf", "#a77b32"];
 for (let i = 0; i < amount; i++) {
 particles.push({
 x: Math.random() * window.innerWidth,
 y: -20 - Math.random() * window.innerHeight *.35,
 vx: (Math.random() -.5) * 3.5,
 vy: 2 + Math.random() * 4,
 size: 3 + Math.random() * 5,
 rotation: Math.random() * Math.PI,
 spin: (Math.random() -.5) *.15,
 color: colors[Math.floor(Math.random() * colors.length)],
 life: 180 + Math.random() * 100
 });
 }
 if (!animationRunning) {
 animationRunning = true;
 requestAnimationFrame(drawConfetti);
 }
}

function drawConfetti() {
 ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
 particles = particles.filter(p => p.life > 0 && p.y < window.innerHeight + 30);
 particles.forEach(p => {
 p.x += p.vx;
 p.y += p.vy;
 p.vy +=.018;
 p.rotation += p.spin;
 p.life--;
 ctx.save();
 ctx.translate(p.x, p.y);
 ctx.rotate(p.rotation);
 ctx.fillStyle = p.color;
 ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size *.65);
 ctx.restore();
 });
 if (particles.length) requestAnimationFrame(drawConfetti);
 else {
 ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
 animationRunning = false;
 }
}

// Small welcome sparkle burst on first load.
window.addEventListener("load", () => setTimeout(() => burstConfetti(45), 700));
