// --- Constants & Config ---
const CRUSH_NAME = "Honey";
const introText = `Psst... look over here, ${CRUSH_NAME} `;

// --- DOM Elements ---
const loadingScreen = document.getElementById('loading-screen');
const app = document.getElementById('app');
const typingText = document.getElementById('typing-text');
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const processingScreen = document.getElementById('processing-screen');
const processingText = document.getElementById('processing-text');
const successScreen = document.getElementById('success-screen');
const replayBtn = document.getElementById('replay-btn');
const statNumbers = document.querySelectorAll('.stat-number');

// --- Initialization ---
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            app.classList.remove('hidden');
            typeIntro();
            animateStats();
        }, 500);
    }, 2000); // 2 second fake loading
});

// --- Animated Typing Effect ---
function typeIntro() {
    let i = 0;
    typingText.innerHTML = "";
    const timer = setInterval(() => {
        if (i < introText.length) {
            typingText.innerHTML += introText.charAt(i);
            i++;
        } else {
            // typingText.innerHTML += '<i class="fa-solid fa-heart text-primary"></i>';
            clearInterval(timer);
        }
    }, 120);
}

// --- Fake Statistics Counter ---
function animateStats() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute('data-target'));
                let currentVal = 0;
                const increment = endVal / 40;
                const updateCounter = setInterval(() => {
                    currentVal += increment;
                    if (currentVal >= endVal) {
                        target.innerText = endVal;
                        clearInterval(updateCounter);
                    } else {
                        target.innerText = Math.ceil(currentVal);
                    }
                }, 40);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(stat => observer.observe(stat));
}

// --- Runaway NO Button Logic ---
let dodgeCount = 0;

function dodgeCursor(e) {
    if (e.type === 'touchstart') {
        e.preventDefault();
    }

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - btnWidth - 50;
    const maxY = window.innerHeight - btnHeight - 50;

    const randomX = Math.max(10, Math.random() * maxX);
    const randomY = Math.max(10, Math.random() * maxY);

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.zIndex = "999";

    dodgeCount++;
    let scale = Math.max(0.3, 1 - (dodgeCount * 0.08));
    noBtn.style.transform = `scale(${scale})`;
}

noBtn.addEventListener('mouseover', dodgeCursor);
noBtn.addEventListener('touchstart', dodgeCursor);
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert("Error 404: The 'NO' option is permanently disabled.");
});

// --- YES Button Logic ---
yesBtn.addEventListener('click', () => {
    processingScreen.classList.remove('hidden');

    const cozyMessages = [
        "Sending a tiny hug...",
        "Counting my lucky stars...",
        "Making a wish...",
        "Result: It was always you. <i class='fa-solid fa-heart'></i>"
    ];

    let step = 0;
    const textInterval = setInterval(() => {
        step++;
        if (step < cozyMessages.length) {
            // Add a slight fade effect to the text change
            processingText.style.opacity = 0;
            setTimeout(() => {
                processingText.innerHTML = cozyMessages[step];
                processingText.style.opacity = 1;
            }, 300);
        } else {
            clearInterval(textInterval);
            finishProposal();
        }
    }, 1500);
});

function finishProposal() {
    processingScreen.classList.add('hidden');
    app.classList.add('hidden');
    successScreen.classList.remove('hidden');
    triggerConfetti();

    // Continuous hearts dropping in background
    setInterval(() => createParticle(true), 350);
}

// --- Replay Logic ---
replayBtn.addEventListener('click', () => {
    location.reload();
});

// --- Heart Trail Effect ---
function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
    heart.className = 'cursor-heart';
    heart.style.left = `${x - 10}px`; // Center to cursor
    heart.style.top = `${y - 10}px`;
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Throttling for smooth trail performance without lagging
let lastHeartTime = 0;
document.addEventListener('mousemove', (e) => {
    if (Date.now() - lastHeartTime > 60) {
        createHeart(e.pageX, e.pageY);
        lastHeartTime = Date.now();
    }
});
document.addEventListener('touchmove', (e) => {
    if (Date.now() - lastHeartTime > 60) {
        createHeart(e.touches[0].pageX, e.touches[0].pageY);
        lastHeartTime = Date.now();
    }
});

// --- Confetti & Particle Explosion using Font Awesome ---
function triggerConfetti() {
    for (let i = 0; i < 60; i++) {
        setTimeout(() => createParticle(false), Math.random() * 2000);
    }
}

function createParticle(isHeartOnly) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // Font Awesome classes for variety
    const icons = [
        'fa-solid fa-heart text-primary',
        'fa-solid fa-star text-accent',
        'fa-regular fa-star text-primary',
        'fa-solid fa-candy-cane text-accent',

    ];

    const selectedIcon = isHeartOnly ? icons[0] : icons[Math.floor(Math.random() * icons.length)];
    particle.innerHTML = `<i class="${selectedIcon}"></i>`;

    // Randomize position and animation properties
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 3 + 2.5; // 2.5s - 5.5s
    const size = Math.random() * 1.2 + 0.8; // 0.8rem - 2rem

    particle.style.left = `${startX}px`;
    particle.style.top = `-30px`;
    particle.style.fontSize = `${size}rem`;
    particle.style.animationDuration = `${duration}s`;

    document.body.appendChild(particle);

    // Cleanup DOM
    setTimeout(() => {
        particle.remove();
    }, duration * 1000);
}

document.addEventListener('mousemove', (e) => {
    if (Date.now() - lastHeartTime > 120) {
        createHeart(e.pageX, e.pageY);
        lastHeartTime = Date.now();
    }
});

document.addEventListener('touchmove', (e) => {
    if (Date.now() - lastHeartTime > 150) {
        createHeart(e.touches[0].pageX, e.touches[0].pageY);
        lastHeartTime = Date.now();
    }
}, { passive: true });