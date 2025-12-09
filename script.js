/* MOBILE MENU */
let menuBtn = document.querySelector(".menu-btn");
let navbar = document.querySelector(".navbar");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });
}

/* TYPING EFFECT */
function typeEffect(element, speed = 100) {
    let text = element.innerHTML;
    element.innerHTML = "";
    let i = 0;
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

window.addEventListener("load", () => {
    const typingText = document.querySelector(".typing-text");
    if (typingText) typeEffect(typingText, 90);
});

/* LOADING SCREEN */
let loader = document.querySelector(".loading-screen");
let mainWebsite = document.querySelector(".main-website");

window.addEventListener("load", () => {
    setTimeout(() => {
        if (loader) loader.style.opacity = "0";
        setTimeout(() => {
            if (loader) loader.style.display = "none";
            if (mainWebsite) mainWebsite.style.display = "block";
        }, 600);
    }, 2000);
});

/* FADE-IN ON SCROLL */
const fadeElements = document.querySelectorAll(".fade-in");
function checkFadeIn() {
    fadeElements.forEach((el) => {
        let position = el.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) el.classList.add("active");
    });
}
window.addEventListener("scroll", checkFadeIn);
window.addEventListener("load", checkFadeIn);

/* UPTIME DATE + TIME */
function updateUptime() {
    let dateBox = document.getElementById("uptime-date");
    let timeBox = document.getElementById("uptime-time");
    let now = new Date();
    dateBox.innerHTML = now.toLocaleDateString();
    timeBox.innerHTML = now.toLocaleTimeString();
}
setInterval(updateUptime, 1000);
updateUptime();

/* POPUPS */
function openService(id) {
    let box = document.getElementById(id);
    if (box) box.style.display = "flex";
}
function closeService(id) {
    let box = document.getElementById(id);
    if (box) box.style.display = "none";
}

/* ORDER BUTTON */
function orderNow(serviceName) {
    let numbers = ["254100876884","254743158462"];
    let random = numbers[Math.floor(Math.random()*numbers.length)];
    let msg = encodeURIComponent(`Hello, I'm interested in ordering the service: ${serviceName}`);
    window.location.href = `https://wa.me/${random}?text=${msg}`;
}