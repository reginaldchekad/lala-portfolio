const hamburger = document.getElementById("hamburger");
const navLink = document.getElementById("navLinks");
const overlay = document.getElementById("overlay");

// Toggle nav
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLink.classList.toggle("show");
  overlay.classList.toggle("show");
});

// Close menu when clicking on overlay
overlay.addEventListener("click", () => {
  hamburger.classList.remove("active");
  navLink.classList.remove("show");
  overlay.classList.remove("show");
});

// Close menu when clicking a nav link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLink.classList.remove("show");
    overlay.classList.remove("show");
  });
});
/* ================= DARK/LIGHT MODE ================= */
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    if(document.body.classList.contains("light")) {
        themeBtn.textContent = "🌞";
    } else {
        themeBtn.textContent = "🌙";
    }
});

/* ================= TYPING EFFECT ================= */
const typingElement = document.getElementById("typing");
const typingTexts = ["Full Stack Developer", "Backend Specialist", "Frontend Engineer", "Performance Optimizer"];
let typingIndex = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function type() {
    if (typingIndex >= typingTexts.length) typingIndex = 0;
    currentText = typingTexts[typingIndex];

    if (!isDeleting) {
        typingElement.textContent = currentText.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(type, 1500); // wait before deleting
            return;
        }
    } else {
        typingElement.textContent = currentText.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            typingIndex++;
        }
    }
    setTimeout(type, isDeleting ? 100 : 150);
}

type();

/* ================= COUNTERS ================= */
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    counter.innerText = "0";
    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;
        const increment = target / 200; // speed
        if (current < target) {
            counter.innerText = `${Math.ceil(current + increment)}`;
            setTimeout(updateCounter, 300);
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
});

/* ================= TESTIMONIAL SLIDER ================= */
const testimonialSlider = document.querySelector(".testimonial-slider");
let slideIndex = 0;
const slides = document.querySelectorAll(".testimonial-card");

function showSlides() {
    slides.forEach((slide, idx) => {
        slide.style.display = "none";
    });
    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 5000); // Change slide every 5 seconds
}

showSlides();

/* ================= SMOOTH SCROLL NAV ================= */
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const targetId = link.getAttribute("href").slice(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: "smooth" });
    });
});