
window.addEventListener('scroll', function() {
    const navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("nav-scrolled");
        navbar.classList.add("black-glass");
        navbar.classList.remove("glass");
    } else {
        navbar.classList.remove("nav-scrolled");
        navbar.classList.remove("black-glass");
        navbar.classList.add("glass");
    }
});

window.addEventListener('scroll', function() {
    const toTopButton = document.getElementById("TTB")

    if (window.scrollY > 50) {
        toTopButton.classList.add("show");
    } else {
        toTopButton.classList.remove("show");
    }
});

const modalPop = document.getElementById("modalPop");
const modalWeb = document.getElementById("modalWeb");
const modalClose = document.getElementById("modalClose");

modalPop.addEventListener('click', function() {
    modalPopup();
});

modalClose.addEventListener('click', function() {
    modalCloseTab();
});

modalWeb.addEventListener('click', function() {
    modalCloseTab();
});

function modalPopup() {
    modalWeb.classList.add("show-modal");
}

function modalCloseTab() {
    modalWeb.classList.remove("show-modal");
}

const phraseText = document.getElementById("phraseText");

const phrases = [
    "Sounds like a plan.",
    "Don't forget to live.",
    "Pleasure to be meeting you!",
    "Welcome, hope your day's been well!",
    "Keep the vibes well.",
];
const randomIndex = Math.floor(Math.random() * phrases.length);

function loadPhrase(){
    phraseText.textContent = '"' + phrases[randomIndex] + '"';
}

document.addEventListener('DOMContentLoaded', (event) => {
    loadPhrase()
});

// Lil dot effect
const dot = document.querySelector('.cursor-dot');

let mouseX = 0;
let mouseY = 0;

let dotX = 0;
let dotY = 0;

const speed = 0.1; 

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

//   console.log("Mouse X: "+ mouseX)
//   console.log("Mouse Y: "+ mouseY)
});

const lerp = (start, end, amt) => (1 - amt) * start + amt * end;

const animateCursor = () => {
  dotX = lerp(dotX, mouseX, speed);
  dotY = lerp(dotY, mouseY, speed);

  dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;

  requestAnimationFrame(animateCursor);
};

animateCursor();

// 🍔

const hamburgerTrigger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburgerTrigger.addEventListener('click', function() {

    navMenu.classList.toggle('is-active');

    // console.log("I Got Clicked");
})

// Date

const thisYear = document.getElementById("year");
thisYear.innerText = new Date().getFullYear();