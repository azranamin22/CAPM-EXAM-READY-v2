// ===================================
// CAPM Exam Prep - Quiz Engine
// ===================================

let quizState = {
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    score: 0,
    domain: 'all',
    difficulty: 'easy',
    totalQuestions: 10,
    isAnswered: false
};

// Initialize Quiz Setup
document.addEventListener('DOMContentLoaded', () => {
    setupQuizEventListeners();
});

function setupQuizEventListeners() {
    // Difficulty selector
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            quizState.difficulty = btn.dataset.difficulty;
        });
    });
    
    // Start Quiz
    const startBtn = document.getElementById('startQuiz');
    if (startBtn) {
        startBtn.addEventListener('click', startQuiz);
    }
    
    // Quiz Actions
    const submitBtn = document.getElementById('submitAnswer');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitAnswer);
    }
    
    const nextBtn = document.getElementById('nextQuestion');
    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
    }
    
    const prevBtn = document.getElementById('prevQuestion');
    if (prevBtn) {
        prevBtn.addEventListener('click', previousQuestion);
    }
    
    const retakeBtn = document.getElementById('retakeQuiz');
    if (retakeBtn) {
        retakeBtn.addEventListener('click', retakeQuiz);
    }
    
    const reviewBtn = document.getElementById('reviewAnswers');
    if (reviewBtn) {
        reviewBtn.addEventListener('click', reviewAnswers);
    }
}

// Start Quiz
function startQuiz() {
    const domain = document.getElementById('quizDomain').value;
    const numQuestions = parseInt(document.getElementById('quizQuestions').value);
    
    quizState.domain = domain;
    quizState.totalQuestions = numQuestions;
    quizState.currentQuestionIndex = 0;
    quizState.answers = [];
    quizState.score = 0;
    quizState.isAnswered = false;
    
    // Filter questions
    let filteredQuestions = quizQuestions.filter(q => {
        const domainMatch = domain === 'all' || q.domain === domain;
        const difficultyMatch = q.difficulty === quizState.difficulty || quizState.difficulty === 'all';
        return domainMatch && difficultyMatch;
    });
    
    // Shuffle and select questions
    quizState.questions = shuffleArray(filteredQuestions).slice(0, numQuestions);
    
    if (quizState.questions.length === 0) {
        showNotification('No questions available for selected criteria', 'error');
        return;
    }
    
    // Show quiz interface
    document.getElementById('quizSetup').style.display = 'none';
    document.getElementById('quizActive').style.display = 'block';
    document.getElementById('quizResults').style.display = 'none';
    
    // Load first question
    loadQuestion();
    updateQuizProgress();
}

// Load Question
function loadQuestion() {
    const question = quizState.questions[quizState.currentQuestionIndex];
    
    document.getElementById('questionText').innerHTML = `
        <strong>Question ${quizState.currentQuestionIndex + 1}:</strong><br>
        ${question.question}
    `;
    
    const optionsDiv = document.getElementById('questionOptions');
    optionsDiv.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.dataset.index = index;
        
        // Check if already answered
        const savedAnswer = quizState.answers[quizState.currentQuestionIndex];
        if (savedAnswer !== undefined) {
            if (index === savedAnswer) {
                optionDiv.classList.add('selected');
            }
            if (quizState.isAnswered) {
                if (index === question.correct) {
                    optionDiv.classList.add('correct');
                } else if (index === savedAnswer) {
                    optionDiv.classList.add('incorrect');
                }
            }
        }
        
        optionDiv.addEventListener('click', () => selectOption(index));
        optionsDiv.appendChild(optionDiv);
    });
    
    // Update buttons
    document.getElementById('prevQuestion').disabled = quizState.currentQuestionIndex === 0;
    
    // Hide/show feedback
    const feedbackDiv = document.getElementById('questionFeedback');
    if (quizState.isAnswered) {
        showFeedback();
    } else {
        feedbackDiv.style.display = 'none';
    }
}

// Select Option
function selectOption(index) {
    if (quizState.isAnswered) return;
    
    // Clear previous selection
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Select new option
    document.querySelectorAll('.option')[index].classList.add('selected');
    quizState.answers[quizState.currentQuestionIndex] = index;
}

// Submit Answer
function submitAnswer() {
    const selectedAnswer = quizState.answers[quizState.currentQuestionIndex];
    
    if (selectedAnswer === undefined) {
        showNotification('Please select an answer', 'error');
        return;
    }
    
    quizState.isAnswered = true;
    
    const question = quizState.questions[quizState.currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correct;
    
    if (isCorrect) {
        quizState.score++;
    }
    
    // Update UI
    document.querySelectorAll('.option').forEach((opt, index) => {
        if (index === question.correct) {
            opt.classList.add('correct');
        } else if (index === selectedAnswer) {
            opt.classList.add('incorrect');
        }
    });
    
    showFeedback();
    
    // Update buttons
    document.getElementById('submitAnswer').style.display = 'none';
    document.getElementById('nextQuestion').style.display = 'inline-flex';
    
    updateQuizProgress();
}

// Show Feedback
function showFeedback() {
    const question = quizState.questions[quizState.currentQuestionIndex];
    const selectedAnswer = quizState.answers[quizState.currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correct;
    
    const feedbackDiv = document.getElementById('questionFeedback');
    feedbackDiv.className = `question-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedbackDiv.innerHTML = `
        <strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</strong><br>
        ${question.explanation}
    `;
    feedbackDiv.style.display = 'block';
}

// Next Question
function nextQuestion() {
    if (quizState.currentQuestionIndex < quizState.questions.length - 1) {
        quizState.currentQuestionIndex++;
        quizState.isAnswered = false;
        
        document.getElementById('submitAnswer').style.display = 'inline-flex';
        document.getElementById('nextQuestion').style.display = 'none';
        
        loadQuestion();
        updateQuizProgress();
    } else {
        finishQuiz();
    }
}

// Previous Question
function previousQuestion() {
    if (quizState.currentQuestionIndex > 0) {
        quizState.currentQuestionIndex--;
        quizState.isAnswered = false;
        
        document.getElementById('submitAnswer').style.display = 'inline-flex';
        document.getElementById('nextQuestion').style.display = 'none';
        
        loadQuestion();
        updateQuizProgress();
    }
}

// Update Quiz Progress
function updateQuizProgress() {
    document.getElementById('currentQuestion').textContent = quizState.currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = quizState.questions.length;
    document.getElementById('currentScore').textContent = quizState.score;
    document.getElementById('maxScore').textContent = quizState.currentQuestionIndex + 1;
    
    const progress = ((quizState.currentQuestionIndex + 1) / quizState.questions.length) * 100;
    document.getElementById('quizProgressBar').style.width = progress + '%';
}

// Finish Quiz
function finishQuiz() {
    const percentage = Math.round((quizState.score / quizState.questions.length) * 100);
    
    // Save score
    appState.user.quizScores.push(percentage);
    addPoints(quizState.score * 10, 'Quiz completed');
    saveUserData();
    checkBadges();
    
    // Show results
    document.getElementById('quizActive').style.display = 'none';
    document.getElementById('quizResults').style.display = 'block';
    
    document.getElementById('finalScore').textContent = percentage;
    
    let message = '';
    if (percentage >= 90) {
        message = 'Excellent! You\'re mastering the material!';
    } else if (percentage >= 70) {
        message = 'Good job! You\'re on the right track!';
    } else if (percentage >= 50) {
        message = 'Not bad, but more study is needed.';
    } else {
        message = 'Keep studying! Review the material and try again.';
    }
    document.getElementById('scoreMessage').textContent = message;
    
    // Show breakdown
    const breakdownDiv = document.getElementById('resultsBreakdown');
    breakdownDiv.innerHTML = `
        <h3>Results Breakdown</h3>
        <p><strong>Correct Answers:</strong> ${quizState.score} / ${quizState.questions.length}</p>
        <p><strong>Percentage:</strong> ${percentage}%</p>
        <p><strong>Domain:</strong> ${quizState.domain === 'all' ? 'Mixed' : capmData.domains[quizState.domain].name}</p>
        <p><strong>Difficulty:</strong> ${quizState.difficulty}</p>
    `;
    
    showNotification(`Quiz completed! Score: ${percentage}%`, 'success');
}

// Retake Quiz
function retakeQuiz() {
    document.getElementById('quizResults').style.display = 'none';
    document.getElementById('quizSetup').style.display = 'block';
}

// Review Answers
function reviewAnswers() {
    quizState.currentQuestionIndex = 0;
    quizState.isAnswered = true;
    
    document.getElementById('quizResults').style.display = 'none';
    document.getElementById('quizActive').style.display = 'block';
    
    document.getElementById('submitAnswer').style.display = 'none';
    document.getElementById('nextQuestion').style.display = 'inline-flex';
    
    loadQuestion();
    updateQuizProgress();
}

// Utility: Shuffle Array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

console.log('Quiz Engine loaded successfully!');

// Made with Bob
