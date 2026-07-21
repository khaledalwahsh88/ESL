/* ==========================================
   Food Detective - JavaScript Game Logic
   ========================================== */

// --- Questions Database (Grade 9 Curriculum: Simple Present & Food Vocabulary) ---
const questionBank = [
    {
        id: 1,
        type: "grammar",
        sentence: "Sara ___ milk every morning for breakfast.",
        options: [
            { text: "drinks", icon: "🥛", isCorrect: true },
            { text: "drink", icon: "🥛", isCorrect: false },
            { text: "drinking", icon: "🥛", isCorrect: false },
            { text: "drank", icon: "🥛", isCorrect: false }
        ],
        hint: "Grammar Rule: Third-person singular (She) takes '-s' in Simple Present.",
        explanation: "Correct! 'Sara' is 'She', so we add '-s' to the verb: 'drinks'."
    },
    {
        id: 2,
        type: "vocabulary",
        sentence: "Detective Clue: 'A baked food made from flour and water. I eat it with cheese.'",
        options: [
            { text: "Bread", icon: "🍞", isCorrect: true },
            { text: "Rice", icon: "🍚", isCorrect: false },
            { text: "Pizza", icon: "🍕", isCorrect: false },
            { text: "Apple", icon: "🍎", isCorrect: false }
        ],
        hint: "Vocabulary Item: Basic daily bread item eaten every day.",
        explanation: "Great job! Bread (🍞) is baked from flour and water."
    },
    {
        id: 3,
        type: "grammar",
        sentence: "They ___ fresh salad for lunch every day.",
        options: [
            { text: "eat", icon: "🥗", isCorrect: true },
            { text: "eats", icon: "🥗", isCorrect: false },
            { text: "eating", icon: "🥗", isCorrect: false },
            { text: "is eat", icon: "🥗", isCorrect: false }
        ],
        hint: "Grammar Rule: Plural subject (They) uses the base form of the verb without '-s'.",
        explanation: "Spot on! 'They' is plural, so we use the base verb 'eat'."
    },
    {
        id: 4,
        type: "vocabulary",
        sentence: "Detective Clue: 'A white or yellow dairy product made from milk.'",
        options: [
            { text: "Cheese", icon: "🧀", isCorrect: true },
            { text: "Chicken", icon: "🍗", isCorrect: false },
            { text: "Juice", icon: "🧃", isCorrect: false },
            { text: "Fish", icon: "🐟", isCorrect: false }
        ],
        hint: "Vocabulary Item: Famous dairy food product.",
        explanation: "Correct! Cheese (🧀) is a rich dairy food made from milk."
    },
    {
        id: 5,
        type: "grammar",
        sentence: "My father ___ hot coffee in the evening.",
        options: [
            { text: "prefers", icon: "☕", isCorrect: true },
            { text: "prefer", icon: "☕", isCorrect: false },
            { text: "preferring", icon: "☕", isCorrect: false },
            { text: "prefers to", icon: "☕", isCorrect: false }
        ],
        hint: "Grammar Rule: 'My father' = 'He' ➡️ Add '-s' to prefer.",
        explanation: "Excellent! 'My father' is singular (He), so we use 'prefers'."
    },
    {
        id: 6,
        type: "vocabulary",
        sentence: "Detective Clue: 'A red fruit that is sweet and healthy.'",
        options: [
            { text: "Apple", icon: "🍎", isCorrect: true },
            { text: "Banana", icon: "🍌", isCorrect: false },
            { text: "Orange", icon: "🍊", isCorrect: false },
            { text: "Carrot", icon: "🥕", isCorrect: false }
        ],
        hint: "Vocabulary Item: Common healthy fruit.",
        explanation: "Right! An apple (🍎) a day keeps the doctor away!"
    },
    {
        id: 7,
        type: "grammar",
        sentence: "Does Ali ___ grilled chicken on Fridays?",
        options: [
            { text: "like", icon: "🍗", isCorrect: true },
            { text: "likes", icon: "🍗", isCorrect: false },
            { text: "liked", icon: "🍗", isCorrect: false },
            { text: "liking", icon: "🍗", isCorrect: false }
        ],
        hint: "Grammar Rule: In questions with 'Does', use the base verb (without '-s').",
        explanation: "Well done! After 'Does', the main verb stays in base form ('like')."
    },
    {
        id: 8,
        type: "vocabulary",
        sentence: "Detective Clue: 'White grains cooked and served with meat or vegetables.'",
        options: [
            { text: "Rice", icon: "🍚", isCorrect: true },
            { text: "Burger", icon: "🍔", isCorrect: false },
            { text: "Milk", icon: "🥛", isCorrect: false },
            { text: "Cake", icon: "🍰", isCorrect: false }
        ],
        hint: "Vocabulary Item: Very common staple food in Jordan.",
        explanation: "Correct! Rice (🍚) is eaten daily with stew or meat."
    },
    {
        id: 9,
        type: "grammar",
        sentence: "We ___ fresh fruit juice on hot summer days.",
        options: [
            { text: "drink", icon: "🧃", isCorrect: true },
            { text: "drinks", icon: "🧃", isCorrect: false },
            { text: "drinking", icon: "🧃", isCorrect: false },
            { text: "dranks", icon: "🧃", isCorrect: false }
        ],
        hint: "Grammar Rule: Subject 'We' takes the base verb 'drink'.",
        explanation: "Correct! 'We' takes base form 'drink'."
    },
    {
        id: 10,
        type: "vocabulary",
        sentence: "Detective Clue: 'A liquid food made by cooking meat or vegetables in water.'",
        options: [
            { text: "Soup", icon: "🍲", isCorrect: true },
            { text: "Salad", icon: "🥗", isCorrect: false },
            { text: "Pizza", icon: "🍕", isCorrect: false },
            { text: "Cheese", icon: "🧀", isCorrect: false }
        ],
        hint: "Vocabulary Item: Warm dish served in bowls.",
        explanation: "Bingo! Soup (🍲) is a delicious warm liquid dish."
    },
    {
        id: 11,
        type: "grammar",
        sentence: "My mother ___ delicious pizza for us on weekends.",
        options: [
            { text: "makes", icon: "🍕", isCorrect: true },
            { text: "make", icon: "🍕", isCorrect: false },
            { text: "making", icon: "🍕", isCorrect: false },
            { text: "ismake", icon: "🍕", isCorrect: false }
        ],
        hint: "Grammar Rule: 'My mother' = 'She' ➡️ Verb + '-s' (makes).",
        explanation: "Awesome! 'My mother' is singular (She), so we say 'makes'."
    },
    {
        id: 12,
        type: "vocabulary",
        sentence: "Detective Clue: 'A popular Italian food with dough, cheese, and tomato sauce.'",
        options: [
            { text: "Pizza", icon: "🍕", isCorrect: true },
            { text: "Bread", icon: "🍞", isCorrect: false },
            { text: "Soup", icon: "🍲", isCorrect: false },
            { text: "Fish", icon: "🐟", isCorrect: false }
        ],
        hint: "Vocabulary Item: Flat dough topped with cheese and tomato.",
        explanation: "Spot on! Pizza (🍕) is loved all around the world!"
    },
    {
        id: 13,
        type: "grammar",
        sentence: "Huda ___ not eat fast food because she prefers healthy food.",
        options: [
            { text: "does", icon: "🍔", isCorrect: true },
            { text: "do", icon: "🍔", isCorrect: false },
            { text: "is", icon: "🍔", isCorrect: false },
            { text: "are", icon: "🍔", isCorrect: false }
        ],
        hint: "Grammar Rule: Negative Simple Present for She is 'does not' (doesn't).",
        explanation: "Correct! 'Huda' takes 'does not' (doesn't) in Simple Present."
    },
    {
        id: 14,
        type: "vocabulary",
        sentence: "Detective Clue: 'Food from sea animals that swims in water.'",
        options: [
            { text: "Fish", icon: "🐟", isCorrect: true },
            { text: "Chicken", icon: "🍗", isCorrect: false },
            { text: "Rice", icon: "🍚", isCorrect: false },
            { text: "Cheese", icon: "🧀", isCorrect: false }
        ],
        hint: "Vocabulary Item: Healthy seafood rich in Omega 3.",
        explanation: "Great job! Fish (🐟) comes from oceans and rivers."
    },
    {
        id: 15,
        type: "grammar",
        sentence: "Students ___ fresh apples during recess.",
        options: [
            { text: "buy", icon: "🍎", isCorrect: true },
            { text: "buys", icon: "🍎", isCorrect: false },
            { text: "buying", icon: "🍎", isCorrect: false },
            { text: "is buying", icon: "🍎", isCorrect: false }
        ],
        hint: "Grammar Rule: Plural noun 'Students' (They) ➡️ base verb 'buy'.",
        explanation: "Correct! 'Students' is plural, so we use 'buy'."
    },
    {
        id: 16,
        type: "vocabulary",
        sentence: "Detective Clue: 'A sweet baked food eaten on birthdays.'",
        options: [
            { text: "Cake", icon: "🍰", isCorrect: true },
            { text: "Bread", icon: "🍞", isCorrect: false },
            { text: "Salad", icon: "🥗", isCorrect: false },
            { text: "Soup", icon: "🍲", isCorrect: false }
        ],
        hint: "Vocabulary Item: Birthday dessert treat.",
        explanation: "Sweet choice! Cake (🍰) is a sweet celebratory food."
    },
    {
        id: 17,
        type: "grammar",
        sentence: "I always ___ pure water after exercising.",
        options: [
            { text: "drink", icon: "💧", isCorrect: true },
            { text: "drinks", icon: "💧", isCorrect: false },
            { text: "drinking", icon: "💧", isCorrect: false },
            { text: "drank", icon: "💧", isCorrect: false }
        ],
        hint: "Grammar Rule: Subject 'I' takes base verb 'drink'.",
        explanation: "Correct! 'I' always uses the base verb form 'drink'."
    },
    {
        id: 18,
        type: "vocabulary",
        sentence: "Detective Clue: 'A dish of mixed green raw vegetables like lettuce and cucumber.'",
        options: [
            { text: "Salad", icon: "🥗", isCorrect: true },
            { text: "Burger", icon: "🍔", isCorrect: false },
            { text: "Cheese", icon: "🧀", isCorrect: false },
            { text: "Rice", icon: "🍚", isCorrect: false }
        ],
        hint: "Vocabulary Item: Healthy green bowl.",
        explanation: "Healthy choice! Salad (🥗) is full of vitamins!"
    },
    {
        id: 19,
        type: "grammar",
        sentence: "The chef ___ fresh orange juice every morning.",
        options: [
            { text: "prepares", icon: "🍊", isCorrect: true },
            { text: "prepare", icon: "🍊", isCorrect: false },
            { text: "preparing", icon: "🍊", isCorrect: false },
            { text: "is prepare", icon: "🍊", isCorrect: false }
        ],
        hint: "Grammar Rule: 'The chef' (He/She) ➡️ Verb + '-s' (prepares).",
        explanation: "Exact! Singular noun 'The chef' takes 'prepares'."
    },
    {
        id: 20,
        type: "vocabulary",
        sentence: "Detective Clue: 'A sandwich containing a grilled meat patty inside a bun.'",
        options: [
            { text: "Burger", icon: "🍔", isCorrect: true },
            { text: "Pizza", icon: "🍕", isCorrect: false },
            { text: "Soup", icon: "🍲", isCorrect: false },
            { text: "Apple", icon: "🍎", isCorrect: false }
        ],
        hint: "Vocabulary Item: Popular fast food sandwich.",
        explanation: "Master Detective! Burger (🍔) is a classic meat patty sandwich."
    }
];

// --- State Variables ---
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let maxStreak = 0;
let isAnswered = false;
let soundEnabled = true;

// --- DOM Elements ---
const gameCard = document.getElementById("gameCard");
const caseBadge = document.getElementById("caseBadge");
const clueSentence = document.getElementById("clueSentence");
const clueHint = document.getElementById("clueHint");
const optionsGrid = document.getElementById("optionsGrid");
const feedbackBanner = document.getElementById("feedbackBanner");
const feedbackIcon = document.getElementById("feedbackIcon");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackDetail = document.getElementById("feedbackDetail");
const nextBtn = document.getElementById("nextBtn");

const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("scoreText");
const streakText = document.getElementById("streakText");

const soundToggleBtn = document.getElementById("soundToggleBtn");
const soundIcon = document.getElementById("soundIcon");
const restartHeaderBtn = document.getElementById("restartHeaderBtn");

const resultsModal = document.getElementById("resultsModal");
const resultTrophy = document.getElementById("resultTrophy");
const resultTitle = document.getElementById("resultTitle");
const resultSubtitle = document.getElementById("resultSubtitle");
const starsContainer = document.getElementById("starsContainer");
const finalScoreVal = document.getElementById("finalScoreVal");
const accuracyVal = document.getElementById("accuracyVal");
const maxStreakVal = document.getElementById("maxStreakVal");
const playAgainBtn = document.getElementById("playAgainBtn");

const confettiCanvas = document.getElementById("confettiCanvas");

// --- Audio Synthesizer (Web Audio API) ---
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
    }
}

function playSound(type) {
    if (!soundEnabled) return;
    try {
        initAudio();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'correct') {
            // High double chime
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, now); // C5
            osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1); // E5
            osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.2); // G5
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
            osc.start(now);
            osc.stop(now + 0.4);
        } else if (type === 'wrong') {
            // Low buzz
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(220, now); // A3
            osc.frequency.exponentialRampToValueAtTime(146.83, now + 0.25); // D3
            gain.gain.setValueAtTime(0.25, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
        } else if (type === 'win') {
            // Celebratory Arpeggio
            const notes = [523.25, 659.25, 783.99, 1046.50];
            notes.forEach((freq, i) => {
                const noteOsc = audioCtx.createOscillator();
                const noteGain = audioCtx.createGain();
                noteOsc.type = 'triangle';
                noteOsc.frequency.setValueAtTime(freq, now + i * 0.12);
                noteGain.gain.setValueAtTime(0.3, now + i * 0.12);
                noteGain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.12 + 0.3);
                noteOsc.connect(noteGain);
                noteGain.connect(audioCtx.destination);
                noteOsc.start(now + i * 0.12);
                noteOsc.stop(now + i * 0.12 + 0.3);
            });
        }
    } catch (e) {
        console.warn("Audio synthesis unavailable:", e);
    }
}

// --- Confetti Particle System ---
let particles = [];
let confettiCtx = confettiCanvas.getContext('2d');
let animFrameId = null;

function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function triggerConfetti() {
    const colors = ['#6366f1', '#a855f7', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];
    for (let i = 0; i < 60; i++) {
        particles.push({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2 - 100,
            vx: (Math.random() - 0.5) * 12,
            vy: (Math.random() - 0.7) * 14,
            size: Math.random() * 8 + 6,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rSpeed: (Math.random() - 0.5) * 10,
            life: 1
        });
    }
    if (!animFrameId) {
        updateConfetti();
    }
}

function updateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.3; // gravity
        p.rotation += p.rSpeed;
        p.life -= 0.015;

        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate((p.rotation * Math.PI) / 180);
        confettiCtx.fillStyle = p.color;
        confettiCtx.globalAlpha = Math.max(0, p.life);
        confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        confettiCtx.restore();

        if (p.life <= 0 || p.y > window.innerHeight) {
            particles.splice(idx, 1);
        }
    });

    if (particles.length > 0) {
        animFrameId = requestAnimationFrame(updateConfetti);
    } else {
        animFrameId = null;
    }
}

// --- Array Utility Functions ---
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// --- Game Functions ---
function initGame() {
    // Shuffle questions and select options
    currentQuestions = shuffleArray(questionBank).map(q => {
        return {
            ...q,
            options: shuffleArray(q.options)
        };
    });

    currentIndex = 0;
    score = 0;
    streak = 0;
    maxStreak = 0;
    isAnswered = false;

    resultsModal.classList.add("hidden");
    updateStatsUI();
    loadQuestion();
}

function updateStatsUI() {
    const total = currentQuestions.length;
    progressText.innerText = `${currentIndex + 1} / ${total}`;
    const pct = Math.round(((currentIndex) / total) * 100);
    progressBar.style.width = `${pct}%`;

    scoreText.innerText = score;
    streakText.innerText = `🔥 x${streak}`;
}

function loadQuestion() {
    isAnswered = false;
    feedbackBanner.classList.add("hidden");

    const currentQ = currentQuestions[currentIndex];
    caseBadge.innerText = `Case File #${currentIndex + 1} (${currentQ.type.toUpperCase()})`;
    
    // Format blank in clue sentence
    const formattedSentence = currentQ.sentence.replace(
        "___",
        `<span class="blank-target" id="blankTarget">___</span>`
    );
    clueSentence.innerHTML = formattedSentence;
    clueHint.innerText = currentQ.hint;

    // Render options
    optionsGrid.innerHTML = "";
    currentQ.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.setAttribute("data-index", index);
        btn.innerHTML = `
            <span class="option-key">${index + 1}</span>
            <span class="option-icon">${opt.icon}</span>
            <span class="option-text">${opt.text}</span>
        `;
        btn.addEventListener("click", () => handleSelectOption(index));
        optionsGrid.appendChild(btn);
    });

    updateStatsUI();
}

function handleSelectOption(selectedIndex) {
    if (isAnswered) return;
    isAnswered = true;

    initAudio();
    const currentQ = currentQuestions[currentIndex];
    const selectedOpt = currentQ.options[selectedIndex];
    const optionBtns = optionsGrid.querySelectorAll(".option-btn");
    const blankTarget = document.getElementById("blankTarget");

    if (selectedOpt.isCorrect) {
        // Correct Answer
        playSound('correct');
        triggerConfetti();

        streak++;
        if (streak > maxStreak) maxStreak = streak;
        const streakBonus = streak > 1 ? streak * 5 : 0;
        score += 10 + streakBonus;

        optionBtns[selectedIndex].classList.add("correct");
        if (blankTarget) {
            blankTarget.innerText = selectedOpt.text;
            blankTarget.classList.add("filled-correct");
        }

        // Show Feedback
        feedbackBanner.className = "feedback-banner correct-banner";
        feedbackIcon.innerText = "✅";
        feedbackTitle.innerText = streak > 2 ? `🔥 ${streak} IN A ROW! Master Detective!` : "Excellent Work!";
        feedbackDetail.innerText = currentQ.explanation;

    } else {
        // Wrong Answer
        playSound('wrong');
        streak = 0;

        optionBtns[selectedIndex].classList.add("wrong");
        
        // Find & highlight correct answer
        const correctIndex = currentQ.options.findIndex(o => o.isCorrect);
        if (correctIndex !== -1) {
            optionBtns[correctIndex].classList.add("correct");
            if (blankTarget) {
                blankTarget.innerText = currentQ.options[correctIndex].text;
                blankTarget.classList.add("filled-wrong");
            }
        }

        // Show Feedback
        feedbackBanner.className = "feedback-banner wrong-banner";
        feedbackIcon.innerText = "❌";
        feedbackTitle.innerText = "Case Evidence Mismatch!";
        feedbackDetail.innerText = currentQ.explanation;
    }

    // Dim remaining options
    optionBtns.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx !== selectedIndex && !currentQ.options[idx].isCorrect) {
            btn.classList.add("dimmed");
        }
    });

    feedbackBanner.classList.remove("hidden");
    updateStatsUI();
}

function handleNextQuestion() {
    currentIndex++;
    if (currentIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResultsModal();
    }
}

function showResultsModal() {
    playSound('win');
    triggerConfetti();

    const total = currentQuestions.length;
    const maxPossibleScore = total * 10;
    const accuracyPct = Math.round((score / (total * 10)) * 100);

    finalScoreVal.innerText = score;
    accuracyVal.innerText = `${accuracyPct}%`;
    maxStreakVal.innerText = `🔥 ${maxStreak}`;

    // Stars & Trophy Title based on performance
    starsContainer.innerHTML = "";
    let starsCount = 1;
    let title = "Junior Detective 🕵️";
    let subtitle = "Keep practicing your English grammar & vocabulary!";
    let trophy = "🥉";

    if (accuracyPct >= 85) {
        starsCount = 3;
        title = "Master Detective! 🏆";
        subtitle = "Incredible! You have mastered the Simple Present & Food Vocabulary!";
        trophy = "🏆";
    } else if (accuracyPct >= 60) {
        starsCount = 2;
        title = "Senior Detective! 🥈";
        subtitle = "Great effort! You solved most cases accurately.";
        trophy = "🥈";
    }

    for (let i = 0; i < 3; i++) {
        const starSpan = document.createElement("span");
        starSpan.className = i < starsCount ? "star lit" : "star";
        starSpan.innerText = "⭐";
        starsContainer.appendChild(starSpan);
    }

    resultTrophy.innerText = trophy;
    resultTitle.innerText = title;
    resultSubtitle.innerText = subtitle;

    resultsModal.classList.remove("hidden");
}

// --- Event Listeners ---
nextBtn.addEventListener("click", handleNextQuestion);
playAgainBtn.addEventListener("click", initGame);

restartHeaderBtn.addEventListener("click", () => {
    if (confirm("Restart game from Case File #1?")) {
        initGame();
    }
});

soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundIcon.innerText = soundEnabled ? "🔊" : "🔇";
});

// Keyboard Shortcuts (1, 2, 3, 4 for options & Enter for Next)
window.addEventListener("keydown", (e) => {
    if (resultsModal.classList.contains("hidden")) {
        if (["1", "2", "3", "4"].includes(e.key) && !isAnswered) {
            const index = parseInt(e.key) - 1;
            const optionBtns = optionsGrid.querySelectorAll(".option-btn");
            if (optionBtns[index]) {
                optionBtns[index].click();
            }
        } else if ((e.key === "Enter" || e.key === " ") && isAnswered) {
            e.preventDefault();
            handleNextQuestion();
        }
    } else {
        if (e.key === "Enter") {
            initGame();
        }
    }
});

// Initialize on page load
document.addEventListener("DOMContentLoaded", initGame);
