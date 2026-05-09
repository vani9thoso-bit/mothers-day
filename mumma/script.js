// Mother's Love Webpage JavaScript

// DOM Elements
const loginSection = document.getElementById('login-section');
const noteSection = document.getElementById('note-section');
const slideshowSection = document.getElementById('slideshow-section');
const finalSection = document.getElementById('final-section');

const passwordInput = document.getElementById('password-input');
const loginBtn = document.getElementById('login-btn');
const errorMsg = document.getElementById('error-msg');

const nextToSlideshowBtn = document.getElementById('next-to-slideshow');

const slideshowImage = document.getElementById('slideshow-image');
const counter = document.querySelector('.counter');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const musicBtn = document.getElementById('music-btn');
const backgroundSong = document.getElementById('background-song');

// Constants
const CORRECT_PASSWORD = 'I love you mumma';
const PHOTOS = ['photo1.jpg', 'photo8.jpg', 'photo2.jpg', 'photo3.jpg', 'photo4.jpg', 'photo5.jpg', 'photo6.jpg', 'photo7.jpg'];
const TOTAL_PHOTOS = PHOTOS.length;
const QUOTES = [
    "Mumma, your love is the light that guides me through every storm. ❤️",
    "Thank you for being my rock, my inspiration, and my forever friend. 💕",
    "Your smile brightens my darkest days and fills my heart with joy. 💖",
    "I am blessed to have a mother like you, who loves me unconditionally. 💗",
    "Your strength and grace inspire me to be the best version of myself. 💓",
    "No words can express how much I cherish you and your endless love. 💞",
    "You are my heroine, my teacher, and my greatest blessing. I love you forever. 💘",
    "Your love is my guiding star, forever shining bright in my heart. 💝"
];

// State Variables
let currentPhotoIndex = 0;
let slideshowInterval;

// Initialize the app
function init() {
    setupEventListeners();
    updateSlideshow();
    // Auto-play music on load
    backgroundSong.currentTime = 50;
    backgroundSong.play().catch(() => {
        // Autoplay blocked, user can use button
    });
}

// Setup all event listeners
function setupEventListeners() {
    // Login functionality
    loginBtn.addEventListener('click', handleLogin);
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleLogin();
        }
    });

    // Navigation
    nextToSlideshowBtn.addEventListener('click', () => {
        showSection(slideshowSection);
        startSlideshow();
    });

    // Slideshow controls
    prevBtn.addEventListener('click', showPreviousPhoto);
    nextBtn.addEventListener('click', showNextPhoto);

    // Music control
    musicBtn.addEventListener('click', toggleMusic);
}

// Handle login
function handleLogin() {
    const password = passwordInput.value.trim();
    if (password === CORRECT_PASSWORD) {
        showSection(noteSection);
        errorMsg.textContent = '';
        passwordInput.value = '';
    } else {
        errorMsg.textContent = 'Oops! Try again with love ❤️';
        passwordInput.value = '';
        passwordInput.focus();
    }
}

// Show a specific section
function showSection(section) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    section.classList.add('active');
}

// Slideshow functions
function updateSlideshow() {
    slideshowImage.src = PHOTOS[currentPhotoIndex];
    counter.textContent = `Photo ${currentPhotoIndex + 1} of ${TOTAL_PHOTOS}`;
    document.getElementById('photo-quote').textContent = QUOTES[currentPhotoIndex];
}

function showNextPhoto() {
    if (currentPhotoIndex < TOTAL_PHOTOS - 1) {
        currentPhotoIndex++;
        updateSlideshow();
        resetSlideshowTimer();
    } else {
        // Reached last photo, go to final section
        clearInterval(slideshowInterval);
        setTimeout(() => {
            showSection(finalSection);
        }, 3000); // Wait 3 seconds after showing last photo
    }
}

function showPreviousPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + TOTAL_PHOTOS) % TOTAL_PHOTOS;
    updateSlideshow();
    resetSlideshowTimer();
}

function startSlideshow() {
    slideshowInterval = setInterval(() => {
        showNextPhoto();
    }, 3000); // Change photo every 3 seconds
}

function resetSlideshowTimer() {
    clearInterval(slideshowInterval);
    startSlideshow();
}

// Music control
function toggleMusic() {
    if (backgroundSong.paused) {
        backgroundSong.play();
        musicBtn.textContent = '⏸ Pause Song';
    } else {
        backgroundSong.pause();
        musicBtn.textContent = '🔊 Play Song';
    }
}

// Auto-advance to final section after last photo
function checkForFinalSection() {
    if (currentPhotoIndex === TOTAL_PHOTOS - 1) {
        setTimeout(() => {
            clearInterval(slideshowInterval);
            showSection(finalSection);
        }, 3000); // Wait 3 seconds after showing last photo
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);