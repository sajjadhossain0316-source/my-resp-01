
/* MILESTONE 2 - WELCOME SCREEN */

const welcomeScreen = document.getElementById("welcomeScreen");

const birthdayScreen = document.getElementById("birthdayScreen");

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", function () {

    welcomeScreen.classList.add("hidden");

    birthdayScreen.classList.remove("hidden");

    console.log("Birthday Celebration Started!");

});

/* =====================================
   MILESTONE 3 - BIRTHDAY CELEBRATION
   Made for Lamisha 💗
===================================== */


// 1. SELECT HTML ELEMENTS

const celebrationCard = document.querySelector(".celebration-card");

const blowButton = document.getElementById("blowButton");

const candleInstruction = document.getElementById("candleInstruction");

const birthdayWish = document.getElementById("birthdayWish");

const confettiContainer = document.getElementById("confettiContainer");

const continueButton = document.getElementById("continueButton");

const birthdayMusic = document.getElementById("birthdayMusic");

const musicButton = document.getElementById("musicButton");


// 2. BLOW THE CANDLES

blowButton.addEventListener("click", function () {

    // Stop the candle flames
    celebrationCard.classList.add("blown");

    // Disable button
    blowButton.disabled = true;

    blowButton.textContent = "✨ Wish Made!";

    // Change instruction
    candleInstruction.textContent =
        "Yayyy! Your wish is on its way! 💗";

    // Show birthday wish after a short delay
    setTimeout(function () {

        birthdayWish.classList.remove("hidden");

    }, 700);


    // Create confetti
    createConfetti();

    console.log("Happy Birthday Lamisha! 🎂");

});


// 3. CONFETTI GENERATOR

function createConfetti() {

    const colors = [
        "#ff8fb8",
        "#d8a5ed",
        "#ffd166",
        "#a0d8ef",
        "#b8e6b8",
        "#ffb4a2"
    ];

    for (let i = 0; i < 100; i++) {

        // Create a new confetti element
        const piece = document.createElement("div");

        piece.classList.add("confetti");

        // Random color
        const randomColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.backgroundColor = randomColor;

        // Random horizontal position
        piece.style.left = Math.random() * 100 + "vw";

        // Random animation duration
        piece.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        // Random delay
        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        // Add to page
        confettiContainer.appendChild(piece);

        // Remove after animation
        piece.addEventListener("animationend", function () {

            piece.remove();

        });

    }

}


// 4. BACKGROUND MUSIC PLAYER

musicButton.addEventListener("click", async function () {

    if (birthdayMusic.paused) {

        try {

            await birthdayMusic.play();

            musicButton.textContent = "⏸ Pause Music";

            console.log("Music is playing 🎵");

        } catch (error) {

            musicButton.textContent = "🎵 Try Music Again";

            console.log("Music could not play:", error);

        }

    } else {

        birthdayMusic.pause();

        musicButton.textContent = "🎵 Play Music";

    }

});


// 5. CONTINUE BUTTON


/* MILESTONE 4 - OPEN PERSONAL SURPRISE */

const surpriseScreen = document.getElementById("surpriseScreen");


/* MILESTONE 6 - FINAL SECRET SURPRISE */

const finalSurprise = document.getElementById("finalSurprise");
const giftBox = document.getElementById("giftBox");
const secretLetter = document.getElementById("secretLetter");

/* Continue to Final Surprise */

 
continueButton.addEventListener("click", function () {

    birthdayScreen.classList.add("hidden");

    surpriseScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* Open the Secret Gift */

giftBox.addEventListener("click", function () {

    giftBox.classList.add("opened");

    document.querySelector(".gift-instruction").innerText =
        "A little message, just for you! 💗";

    setTimeout(function () {

        secretLetter.classList.remove("hidden");

    }, 800);

});


// 6. CONSOLE MESSAGE

console.log("Birthday Celebration Loaded Successfully! 🎉");

/* MILESTONE 5 - INTERACTIVE PHOTO GALLERY */

const galleryPhotos = document.querySelectorAll(".gallery-images img");

const photoLightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");

let currentPhotoIndex = 0;

function showPhoto(index) {

    currentPhotoIndex = (index + galleryPhotos.length) % galleryPhotos.length;

    lightboxImage.src = galleryPhotos[currentPhotoIndex].src;

}

galleryPhotos.forEach(function(photo, index) {

    photo.style.cursor = "pointer";

    photo.addEventListener("click", function() {

        photoLightbox.classList.remove("hidden");

        showPhoto(index);

    });

});

closeLightbox.addEventListener("click", function() {

    photoLightbox.classList.add("hidden");

});

prevPhoto.addEventListener("click", function() {

    showPhoto(currentPhotoIndex - 1);

});

nextPhoto.addEventListener("click", function() {

    showPhoto(currentPhotoIndex + 1);

});

photoLightbox.addEventListener("click", function(event) {

    if (event.target === photoLightbox) {
        photoLightbox.classList.add("hidden");
    }

});
const finalContinueButton =
document.getElementById("finalContinueButton");

finalContinueButton.addEventListener("click", function () {

    surpriseScreen.classList.add("hidden");

    finalSurprise.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
