// Quiz Questions Database
const quizQuestions = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
        correct: 2
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3
    },
    {
        question: "In which year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correct: 2
    },
    {
        question: "What is the smallest unit of life?",
        options: ["Atom", "Molecule", "Cell", "Organ"],
        correct: 2
    },
    {
        question: "Which element has the chemical symbol 'O'?",
        options: ["Gold", "Oxygen", "Silver", "Iron"],
        correct: 1
    },
    {
        question: "What is the speed of light?",
        options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"],
        correct: 0
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        correct: 1
    },
    {
        question: "What is the largest mammal in the world?",
        options: ["African Elephant", "Giraffe", "Blue Whale", "Polar Bear"],
        correct: 2
    }
];

// Global Variables
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let selectedAnswer = null;

// DOM Elements
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const startQuizBtn = document.getElementById('startQuizBtn');
const quizModal = document.getElementById('quizModal');
const closeModal = document.getElementById('closeModal');
const rulesScreen = document.getElementById('rulesScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const exitRules = document.getElementById('exitRules');
const continueQuiz = document.getElementById('continueQuiz');
const exitQuiz = document.getElementById('exitQuiz');
const nextQuestion = document.getElementById('nextQuestion');
const closeResults = document.getElementById('closeResults');
const retakeQuiz = document.getElementById('retakeQuiz');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const currentQuestionEl = document.getElementById('currentQuestion');
const totalQuestionsEl = document.getElementById('totalQuestions');
const timerEl = document.getElementById('timer');
const finalScore = document.getElementById('finalScore');
const resultsMessage = document.getElementById('resultsMessage');

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Quiz Modal Functions
startQuizBtn.addEventListener('click', openQuizModal);
closeModal.addEventListener('click', closeQuizModal);
exitRules.addEventListener('click', closeQuizModal);
exitQuiz.addEventListener('click', closeQuizModal);
closeResults.addEventListener('click', closeQuizModal);
retakeQuiz.addEventListener('click', restartQuiz);

continueQuiz.addEventListener('click', () => {
    rulesScreen.classList.remove('active');
    quizScreen.classList.add('active');
    startQuiz();
});

nextQuestion.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === quizModal) {
        closeQuizModal();
    }
});

function openQuizModal() {
    quizModal.classList.add('active');
    rulesScreen.classList.add('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
}

function closeQuizModal() {
    quizModal.classList.remove('active');
    resetQuiz();
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    totalQuestionsEl.textContent = quizQuestions.length;
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 15;
    selectedAnswer = null;
    nextQuestion.disabled = true;
    
    const question = quizQuestions[currentQuestionIndex];
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    questionText.textContent = question.question;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(button);
    });
    
    startTimer();
}

function selectOption(index) {
    if (selectedAnswer !== null) return; // Prevent multiple selections
    
    selectedAnswer = index;
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    const correctAnswer = quizQuestions[currentQuestionIndex].correct;
    
    clearInterval(timer);
    
    buttons.forEach((btn, idx) => {
        btn.style.pointerEvents = 'none';
        if (idx === correctAnswer) {
            btn.classList.add('correct');
        }
        if (idx === selectedAnswer && selectedAnswer !== correctAnswer) {
            btn.classList.add('incorrect');
        }
    });
    
    if (selectedAnswer === correctAnswer) {
        score++;
    }
    
    nextQuestion.disabled = false;
}

function startTimer() {
    timerEl.textContent = `${timeLeft}s`;
    timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `${timeLeft}s`;
        
        if (timeLeft <= 5) {
            timerEl.style.background = '#f44336';
            timerEl.style.color = 'white';
        }
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            selectOption(-1); // Auto-select wrong answer
            nextQuestion.disabled = false;
        }
    }, 1000);
}

function showResults() {
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    finalScore.textContent = `${score}/${quizQuestions.length}`;
    
    const percentage = (score / quizQuestions.length) * 100;
    
    if (percentage >= 80) {
        resultsMessage.textContent = "Excellent! You're a quiz master! 🎉";
    } else if (percentage >= 60) {
        resultsMessage.textContent = "Great job! You did well! 👏";
    } else if (percentage >= 40) {
        resultsMessage.textContent = "Good effort! Keep practicing! 💪";
    } else {
        resultsMessage.textContent = "Don't worry! Try again! 📚";
    }
}

function restartQuiz() {
    resultsScreen.classList.remove('active');
    rulesScreen.classList.add('active');
    resetQuiz();
}

function resetQuiz() {
    clearInterval(timer);
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    timerEl.style.background = '';
    timerEl.style.color = '';
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .achievement-card, .profile-card, .leaderboard-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Console welcome message
console.log('%c Welcome to QuizMaster! ', 'background: #2196F3; color: white; font-size: 20px; padding: 10px;');
console.log('%c Start testing your knowledge today! ', 'background: #FFC107; color: black; font-size: 14px; padding: 5px;');
