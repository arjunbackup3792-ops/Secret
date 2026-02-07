// Background Hearts Generation
function createHearts() {
    const bg = document.querySelector('.bg-hearts');
    const heartSymbols = ['💖', '🌸', '✨', '🌹', '🥰'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 5 + 5 + 's'; // 5-10s

        bg.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 500);
}
createHearts();

// Navigation Logic
function goToPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
        page.classList.add('hidden');
    });

    // Show target page
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('active');

        // Special actions for specific pages
        if (pageId === 'page-letter') {
            loadLoveLetter();
        }
    }
}

// Love Letter API Fetch
async function loadLoveLetter() {
    const contentDiv = document.getElementById('love-letter-content');

    // Only fetch if empty or showing loading
    if (contentDiv.querySelector('.loading')) {
        try {
            const response = await fetch('/api/love-message');
            const data = await response.json();

            // Typewriter effect
            typeWriter(data.text, contentDiv);
        } catch (error) {
            contentDiv.innerHTML = "My love for you is too big to load... but I love you! 💖 (Error loading letter)";
        }
    }
}

function typeWriter(text, element) {
    element.innerHTML = ''; // Clear loading text
    let i = 0;
    const speed = 50; // ms per char

    function type() {
        if (i < text.length) {
            if (text.charAt(i) === '\n') {
                element.innerHTML += '<br>';
            } else {
                element.innerHTML += text.charAt(i);
            }
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Runaway Button Logic
function moveButton(btn) {
    const container = document.querySelector('.relative-container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();

    // Calculate new bounds (within the window mostly, but relative to viewport)
    // Actually, let's just use fixed position or transform to make it easier to run ANYWHERE on screen
    // Making it position absolute within the screen is more fun

    // Get viewport dimensions
    const maxX = window.innerWidth - btnRect.width - 20;
    const maxY = window.innerHeight - btnRect.height - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    btn.style.position = 'fixed'; // Make it break out of flow
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';

    // Add z-index to ensure it stays on top
    btn.style.zIndex = '1000';
}

// Celebration Logic
function celebrate() {
    goToPage('page-celebration');

    // Confetti explosion
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInOut(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}
