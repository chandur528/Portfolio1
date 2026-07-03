/* ============================
   PORTFOLIO JAVASCRIPT
============================ */

// ----------------------------
// Typing Animation
// ----------------------------
const typingElement = document.getElementById("typing");

const words = [
    "Java Full Stack Developer",
    "Frontend Developer",
    "React Learner",
    "Problem Solver",
    "DSA Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!deleting) {
        typingElement.textContent = currentWord.substring(0, charIndex++);
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length + 1) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ----------------------------
// Dark Mode
// ----------------------------
const darkBtn =
    document.querySelector(".dark-btn") ||
    document.getElementById("theme-toggle");

if (darkBtn) {

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            darkBtn.innerHTML = "☀";
        } else {
            darkBtn.innerHTML = "🌙";
        }

    });

}


// ----------------------------
// Sticky Navbar Shadow
// ----------------------------
window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.15)";
    } else {
        header.style.boxShadow = "none";
    }

});


// ----------------------------
// Smooth Scrolling
// ----------------------------
document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: "smooth"
            });

        }

    });

});


// ----------------------------
// Active Navigation Link
// ----------------------------
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (pageYOffset >= top) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ----------------------------
// Scroll Reveal Animation
// ----------------------------
const revealElements = document.querySelectorAll(".fade-up");

function revealOnScroll() {

    revealElements.forEach(el => {

        const position = el.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// ----------------------------
// Skill Progress Animation
// ----------------------------
const progressBars = document.querySelectorAll(".progress span");

function animateSkills() {

    progressBars.forEach(bar => {

        const value = bar.dataset.width;

        const position = bar.getBoundingClientRect().top;

        if (position < window.innerHeight - 50) {
            bar.style.width = value;
        }

    });

}

window.addEventListener("scroll", animateSkills);
animateSkills();


// ----------------------------
// Back To Top Button
// ----------------------------
const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "30px";
topBtn.style.right = "30px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.background = "#2563eb";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.onclick = () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};


// ----------------------------
// Contact Form Validation
// ----------------------------
const form = document.getElementById("contact-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.border = "2px solid red";
                valid = false;

            } else {

                input.style.border = "2px solid green";

            }

        });

        if (valid) {

            alert("Message Sent Successfully!");

            form.reset();

        }

    });

}


// ----------------------------
// Mobile Menu
// ----------------------------
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("nav ul");

if (menuBtn && menu) {

    menuBtn.addEventListener("click", () => {

        menu.classList.toggle("show");

    });

}


// ----------------------------
// Console Message
// ----------------------------
console.log("Portfolio Loaded Successfully 🚀");