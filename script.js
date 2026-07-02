// ==========================
// For My Nangu ❤️
// script.js
// ==========================

const pages = document.querySelectorAll(".page");
const music = document.getElementById("bgMusic");
const timer = document.getElementById("timer");
const noBtn = document.getElementById("noBtn");
const heartsContainer = document.getElementById("hearts");

let currentPage = 0;

// -------------------------
// Show First Page
// -------------------------
pages.forEach((page, index) => {
    if (index === 0) {
        page.classList.add("active");
    } else {
        page.classList.remove("active");
    }
});

// -------------------------
// Next Page
// -------------------------
function nextPage() {

    if (currentPage < pages.length - 1) {

        pages[currentPage].classList.remove("active");

        currentPage++;

        pages[currentPage].classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        if (music.paused) {
            music.play().catch(() => {});
        }
    }
}

// -------------------------
// Love Timer
// -------------------------

// CHANGE THIS DATE ❤️
// Example: 2024-01-01
// ❤️ Our Love Started Here
const loveDate = new Date(2018, 8, 29);

function updateTimer() {

    const now = new Date();

    const diff = now - loveDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (diff % (1000 * 60)) /
        1000
    );

    if (timer) {

        timer.innerHTML = `
        ❤️ ${days} Days <br>
        ${hours} Hours
        ${minutes} Minutes
        ${seconds} Seconds
        `;

    }

}

setInterval(updateTimer, 1000);

updateTimer();

// -------------------------
// Floating Hearts
// -------------------------

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (18 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 400);

// -------------------------
// Sit-up Counter ❤️
// -------------------------

let situps = 0;

const situpVideo = document.getElementById("situpVideo");
const situpBtn = document.getElementById("situpBtn");
const situpCounter = document.getElementById("situpCount");

function doSitup() {

    situpBtn.disabled = true;

    situpBtn.innerHTML = "🥵 Doing Sit-up...";

    situpVideo.currentTime = 0;

    situpVideo.play();

}

situpVideo.addEventListener("ended", function () {

    situps++;

    situpCounter.innerHTML =
        "💪 Sit-ups Completed : " + situps;

    situpBtn.disabled = false;

    situpBtn.innerHTML =
        "💪 One More Sit-up";

    if (typeof confetti === "function") {

        confetti({
            particleCount: 30,
            spread: 60,
            origin: { y: 0.7 }
        });

    }

});

// -------------------------
// Funny No Button 😂
// -------------------------

const forgiveBox = document.getElementById("forgiveBox");

function moveNoButton(){

    const areaWidth = forgiveBox.clientWidth;
    const areaHeight = forgiveBox.clientHeight;

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const x = Math.random() * (areaWidth - btnWidth);
    const y = Math.random() * (areaHeight - btnHeight);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

}

noBtn.addEventListener("mouseenter", moveNoButton);

// -------------------------
// Forgive ❤️
// -------------------------

function forgive() {

    if (typeof confetti === "function") {

        confetti({

            particleCount: 350,

            spread: 180,

            origin: {
                y: 0.6
            }

        });

    }

    alert(
        "❤️ Thank You Nangu ❤️\n\nYou just made me the happiest person in the world.\n\nI Love You Forever ❤️"
    );

    nextPage();

}

// -------------------------
// Music Volume
// -------------------------

if (music) {

    music.volume = 0.3;

}

// -------------------------
// Keyboard Support
// -------------------------

document.addEventListener("keydown", function (e) {

    if (e.key === "ArrowRight") {

        nextPage();

    }

});

// -------------------------
// Console Message ❤️
// -------------------------

console.log("Made with ❤️ for Nangu");