// 0 = landing, 2–5 = questions, last index = results
let currentScreen = 0;

// 4 answers
let answers = new Array(4).fill(null);

/* ---------- Navigation ---------- */

function nextScreen() {
    const screens = document.querySelectorAll('.screen');
    const current = screens[currentScreen];

    current.classList.remove('active');
    currentScreen++;

    if (currentScreen < screens.length) {
        const next = screens[currentScreen];
        setTimeout(() => next.classList.add('active'), 150);
    }
}

/* ---------- Question answer handling ---------- */

function selectAnswer(questionScreenIndex, answerValue) {
    const questionIndex = questionScreenIndex - 2; // 2–5 -> 0–3
    answers[questionIndex] = answerValue;

    const options = document.querySelectorAll(
        '#screen-' + questionScreenIndex + ' .image-option'
    );
    options.forEach(opt => opt.classList.remove('selected'));

    if (event && event.currentTarget) {
        event.currentTarget.classList.add('selected');
    }

    setTimeout(() => nextScreen(), 400);
}

/* ---------- Hearts animation ---------- */

/**
 * Creates a single heart.
 * Hearts fall faster by using shorter animationDuration values,
 * and more hearts appear by spawning them more frequently.[web:12][web:33]
 */
function createHeart() {
    const screens = document.querySelectorAll('.screen');
    const resultsIndex = screens.length - 1;

    if (currentScreen !== resultsIndex) return;

    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💗';

    heart.style.left = Math.random() * 100 + 'vw';
    // Faster: between 2s and 3.5s
    heart.style.animationDuration = (Math.random() * 1.5 + 2) + 's';

    document.getElementById('hearts-container').appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

/**
 * Start loop with higher spawn rate (more hearts).
 */
function initHearts() {
    // More hearts: spawn roughly 6–8 per second
    setInterval(createHeart, 130);
}

/* Start hearts when results screen becomes active */
const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
            const target = mutation.target;
            if (
                target.classList.contains('active') &&
                target.classList.contains('results-screen')
            ) {
                initHearts();
            }
        }
    });
});

document.querySelectorAll('.screen').forEach(screen => {
    observer.observe(screen, { attributes: true });
});

/* ---------- Results button (no alert) ---------- */

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('results-btn');
    if (btn) {
        btn.addEventListener('click', () => {
            // Hook for future behavior; visually the pulse & pink color are CSS-only.
        });
    }
});

/* ---------- Optional: Enter to start ---------- */

document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && currentScreen === 0) {
        nextScreen();
    }
});

// console.log(answers) if you want to inspect selections.
