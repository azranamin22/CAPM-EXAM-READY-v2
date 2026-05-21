// ===================================
// CAPM Exam Prep - Flashcard System
// ===================================

let flashcardState = {
    cards: [],
    currentCardIndex: 0,
    domain: 'all',
    isFlipped: false,
    masteredCards: JSON.parse(localStorage.getItem('masteredCards')) || [],
    learningCards: JSON.parse(localStorage.getItem('learningCards')) || [],
    reviewQueue: []
};

// Initialize Flashcards
document.addEventListener('DOMContentLoaded', () => {
    setupFlashcardEventListeners();
    loadFlashcards('all');
});

function setupFlashcardEventListeners() {
    // Domain selector
    const domainSelect = document.getElementById('flashcardDomain');
    if (domainSelect) {
        domainSelect.addEventListener('change', (e) => {
            loadFlashcards(e.target.value);
        });
    }
    
    // Flashcard click to flip
    const flashcard = document.getElementById('flashcard');
    if (flashcard) {
        flashcard.addEventListener('click', flipCard);
    }
    
    // Navigation buttons
    const prevBtn = document.getElementById('prevCard');
    if (prevBtn) {
        prevBtn.addEventListener('click', previousCard);
    }
    
    const nextBtn = document.getElementById('nextCard');
    if (nextBtn) {
        nextBtn.addEventListener('click', nextCard);
    }
    
    // Knowledge buttons
    const knowBtn = document.getElementById('knowCard');
    if (knowBtn) {
        knowBtn.addEventListener('click', () => markCard('know'));
    }
    
    const dontKnowBtn = document.getElementById('dontKnowCard');
    if (dontKnowBtn) {
        dontKnowBtn.addEventListener('click', () => markCard('review'));
    }
}

// Load Flashcards
function loadFlashcards(domain) {
    flashcardState.domain = domain;
    flashcardState.currentCardIndex = 0;
    flashcardState.isFlipped = false;
    
    // Filter cards by domain
    if (domain === 'all') {
        flashcardState.cards = [...flashcards];
    } else {
        flashcardState.cards = flashcards.filter(card => card.domain === domain);
    }
    
    // Shuffle cards
    flashcardState.cards = shuffleArray(flashcardState.cards);
    
    if (flashcardState.cards.length === 0) {
        showNotification('No flashcards available for this domain', 'info');
        return;
    }
    
    // Prioritize cards that need review
    prioritizeReviewCards();
    
    // Display first card
    displayCard();
    updateFlashcardStats();
}

// Prioritize Review Cards
function prioritizeReviewCards() {
    const reviewCards = flashcardState.cards.filter(card => 
        flashcardState.learningCards.includes(card.id) && 
        !flashcardState.masteredCards.includes(card.id)
    );
    
    const newCards = flashcardState.cards.filter(card => 
        !flashcardState.learningCards.includes(card.id) && 
        !flashcardState.masteredCards.includes(card.id)
    );
    
    const masteredCards = flashcardState.cards.filter(card => 
        flashcardState.masteredCards.includes(card.id)
    );
    
    // Prioritize: review cards first, then new cards, then mastered
    flashcardState.cards = [...reviewCards, ...newCards, ...masteredCards];
}

// Display Card
function displayCard() {
    if (flashcardState.cards.length === 0) return;
    
    const card = flashcardState.cards[flashcardState.currentCardIndex];
    const flashcardElement = document.getElementById('flashcard');
    
    // Remove flipped class
    flashcardElement.classList.remove('flipped');
    flashcardState.isFlipped = false;
    
    // Update content
    document.getElementById('flashcardFront').innerHTML = `
        <h3>${card.front}</h3>
    `;
    
    document.getElementById('flashcardBack').innerHTML = `
        <p>${card.back}</p>
    `;
    
    // Update card indicator
    document.getElementById('currentCard').textContent = flashcardState.currentCardIndex + 1;
    document.getElementById('totalCards').textContent = flashcardState.cards.length;
    
    // Add card to learning if not already there
    if (!flashcardState.learningCards.includes(card.id) && 
        !flashcardState.masteredCards.includes(card.id)) {
        flashcardState.learningCards.push(card.id);
        saveFlashcardProgress();
    }
    
    // Update navigation buttons
    document.getElementById('prevCard').disabled = flashcardState.currentCardIndex === 0;
    document.getElementById('nextCard').disabled = flashcardState.currentCardIndex === flashcardState.cards.length - 1;
}

// Flip Card
function flipCard() {
    const flashcardElement = document.getElementById('flashcard');
    flashcardState.isFlipped = !flashcardState.isFlipped;
    
    if (flashcardState.isFlipped) {
        flashcardElement.classList.add('flipped');
    } else {
        flashcardElement.classList.remove('flipped');
    }
}

// Previous Card
function previousCard() {
    if (flashcardState.currentCardIndex > 0) {
        flashcardState.currentCardIndex--;
        displayCard();
    }
}

// Next Card
function nextCard() {
    if (flashcardState.currentCardIndex < flashcardState.cards.length - 1) {
        flashcardState.currentCardIndex++;
        displayCard();
    } else {
        // Reached end of deck
        showNotification('You\'ve reviewed all cards in this deck!', 'success');
        addPoints(50, 'Completed flashcard deck');
        
        // Restart deck
        flashcardState.currentCardIndex = 0;
        displayCard();
    }
}

// Mark Card
function markCard(status) {
    const card = flashcardState.cards[flashcardState.currentCardIndex];
    
    if (status === 'know') {
        // Add to mastered if not already there
        if (!flashcardState.masteredCards.includes(card.id)) {
            flashcardState.masteredCards.push(card.id);
            addPoints(5, 'Mastered flashcard');
            showNotification('Card mastered! +5 points', 'success');
        }
        
        // Remove from learning
        const learningIndex = flashcardState.learningCards.indexOf(card.id);
        if (learningIndex > -1) {
            flashcardState.learningCards.splice(learningIndex, 1);
        }
    } else if (status === 'review') {
        // Keep in learning queue
        if (!flashcardState.learningCards.includes(card.id)) {
            flashcardState.learningCards.push(card.id);
        }
        
        // Remove from mastered if it was there
        const masteredIndex = flashcardState.masteredCards.indexOf(card.id);
        if (masteredIndex > -1) {
            flashcardState.masteredCards.splice(masteredIndex, 1);
        }
    }
    
    saveFlashcardProgress();
    updateFlashcardStats();
    checkFlashcardBadges();
    
    // Move to next card
    nextCard();
}

// Update Flashcard Stats
function updateFlashcardStats() {
    const totalCards = flashcards.length;
    const mastered = flashcardState.masteredCards.length;
    const learning = flashcardState.learningCards.length;
    const newCards = totalCards - mastered - learning;
    
    document.getElementById('masteredCards').textContent = mastered;
    document.getElementById('learningCards').textContent = learning;
    document.getElementById('newCards').textContent = Math.max(0, newCards);
}

// Check Flashcard Badges
function checkFlashcardBadges() {
    const reviewedCount = flashcardState.learningCards.length + flashcardState.masteredCards.length;
    const masteredCount = flashcardState.masteredCards.length;
    
    // Check for review badge (50 cards)
    if (reviewedCount >= 50 && !appState.user.badges.includes(7)) {
        appState.user.badges.push(7);
        const badge = badges.find(b => b.id === 7);
        addPoints(badge.points, `Earned badge: ${badge.name}`);
        showNotification(`🏆 Badge Earned: ${badge.name}! +${badge.points} points`, 'success');
        saveUserData();
    }
    
    // Check for mastery badge (100 cards)
    if (masteredCount >= 100 && !appState.user.badges.includes(8)) {
        appState.user.badges.push(8);
        const badge = badges.find(b => b.id === 8);
        addPoints(badge.points, `Earned badge: ${badge.name}`);
        showNotification(`🏆 Badge Earned: ${badge.name}! +${badge.points} points`, 'success');
        saveUserData();
    }
}

// Save Flashcard Progress
function saveFlashcardProgress() {
    localStorage.setItem('masteredCards', JSON.stringify(flashcardState.masteredCards));
    localStorage.setItem('learningCards', JSON.stringify(flashcardState.learningCards));
}

// Spaced Repetition Logic (Advanced Feature)
function getNextReviewDate(cardId, performance) {
    // Simple spaced repetition algorithm
    const intervals = {
        'again': 1,      // Review tomorrow
        'hard': 3,       // Review in 3 days
        'good': 7,       // Review in 1 week
        'easy': 14       // Review in 2 weeks
    };
    
    const days = intervals[performance] || 1;
    const nextReview = new Date();
    nextReview.setDate(nextReview.getDate() + days);
    
    return nextReview;
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (appState.currentSection !== 'flashcards') return;
    
    switch(e.key) {
        case 'ArrowLeft':
            previousCard();
            break;
        case 'ArrowRight':
            nextCard();
            break;
        case ' ':
        case 'Enter':
            e.preventDefault();
            flipCard();
            break;
        case '1':
            markCard('review');
            break;
        case '2':
            markCard('know');
            break;
    }
});

console.log('Flashcard System loaded successfully!');

// Made with Bob
