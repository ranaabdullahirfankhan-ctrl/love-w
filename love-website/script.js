// =========================
// SETTINGS
// =========================

const PASSCODE = "13325";

let input = "";

// =========================
// ELEMENTS
// =========================

const loading = document.getElementById("loadingScreen");
const lockScreen = document.getElementById("lockScreen");
const flowerScene = document.getElementById("flowerScene");
const messagePage = document.getElementById("messagePage");

const dots = document.querySelectorAll(".dot");
const lockContainer = document.querySelector(".lockContainer");

// =========================
// LOADING
// =========================

window.onload = () => {

    setTimeout(() => {

        loading.classList.add("hidden");
        lockScreen.classList.remove("hidden");

    }, 2000);

};

// =========================
// UPDATE DOTS
// =========================

function updateDots() {

    dots.forEach((dot, index) => {

        if (index < input.length) {

            dot.classList.add("active");

        } else {

            dot.classList.remove("active");

        }

    });

}

// =========================
// BUTTON PRESSED
// =========================

function pressKey(number) {

    if (input.length >= 5) return;

    input += number;

    updateDots();

    if (input.length === 5) {

        setTimeout(checkPasscode, 200);

    }

}

// =========================
// DELETE
// =========================

function deleteKey() {

    input = input.slice(0, -1);

    updateDots();

}

// =========================
// KEYBOARD SUPPORT
// =========================

document.addEventListener("keydown", (e) => {

    if (!lockScreen.classList.contains("hidden")) {

        if (!isNaN(e.key)) {

            pressKey(e.key);

        }

        if (e.key === "Backspace") {

            deleteKey();

        }

    }

});

// =========================
// CHECK PIN
// =========================

function checkPasscode() {

    if (input === PASSCODE) {

        openFlowers();

    } else {

        wrongPass();

    }

}

// =========================
// WRONG PIN
// =========================

function wrongPass() {

    lockContainer.classList.add("shake");

    if (navigator.vibrate) {

        navigator.vibrate(250);

    }

    setTimeout(() => {

        lockContainer.classList.remove("shake");

        input = "";

        updateDots();

    }, 500);

}

// =========================
// FLOWER ANIMATION
// =========================

function openFlowers() {

    lockScreen.classList.add("hidden");

    flowerScene.classList.remove("hidden");

    setTimeout(() => {

        flowerScene.classList.add("open");

    }, 300);

    setTimeout(() => {

        flowerScene.classList.add("hidden");

        messagePage.classList.remove("hidden");

    }, 4200);

}

// =========================
// PREVENT RIGHT CLICK
// =========================

document.addEventListener("contextmenu", e => e.preventDefault());

// =========================
// PREVENT TEXT SELECTION
// =========================

document.onselectstart = () => false;