// ===================================
// CAPM Exam Prep - Main Application
// ===================================

// Application State
const appState = {
    currentSection: 'dashboard',
    currentDomain: 'integration',
    theme: localStorage.getItem('theme') || 'light',
    user: {
        points: parseInt(localStorage.getItem('userPoints')) || 0,
        level: parseInt(localStorage.getItem('userLevel')) || 1,
        completedModules: JSON.parse(localStorage.getItem('completedModules')) || [],
        quizScores: JSON.parse(localStorage.getItem('quizScores')) || [],
        badges: JSON.parse(localStorage.getItem('badges')) || [],
        studyStreak: parseInt(localStorage.getItem('studyStreak')) || 0,
        lastStudyDate: localStorage.getItem('lastStudyDate') || null
    }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    loadDashboard();
    updateUserProfile();
    checkStudyStreak();
});

// Initialize App
function initializeApp() {
    // Set theme
    document.documentElement.setAttribute('data-theme', appState.theme);
    updateThemeIcon();
    
    // Load initial content
    loadLearningContent(appState.currentDomain);
    
    console.log('CAPM Exam Prep initialized successfully!');
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            navigateToSection(section);
        });
    });
    
    // Theme Toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Sidebar Domain Items
    document.querySelectorAll('.domain-item').forEach(item => {
        item.addEventListener('click', () => {
            const domain = item.dataset.domain;
            selectDomain(domain);
        });
    });
    
    // Sidebar Collapse
    const collapseBtn = document.getElementById('collapseSidebar');
    if (collapseBtn) {
        collapseBtn.addEventListener('click', () => {
            document.querySelector('.sidebar').classList.toggle('collapsed');
        });
    }
    
    // Global Search
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            handleGlobalSearch(e.target.value);
        });
    }
    
    // Learning Module Domain Buttons
    document.querySelectorAll('.domain-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const domain = btn.dataset.domain;
            selectLearningDomain(domain);
        });
    });
}

// Navigation
function navigateToSection(sectionId) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    
    // Show section
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    appState.currentSection = sectionId;
    
    // Load section-specific content
    if (sectionId === 'dashboard') {
        loadDashboard();
    }
}

// Theme Toggle
function toggleTheme() {
    appState.theme = appState.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', appState.theme);
    localStorage.setItem('theme', appState.theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.querySelector('#themeToggle i');
    icon.className = appState.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Domain Selection
function selectDomain(domain) {
    appState.currentDomain = domain;
    
    // Update sidebar
    document.querySelectorAll('.domain-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-domain="${domain}"]`).classList.add('active');
    
    // Load content
    loadLearningContent(domain);
    navigateToSection('learn');
}

function selectLearningDomain(domain) {
    appState.currentDomain = domain;
    
    // Update buttons
    document.querySelectorAll('.domain-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.domain-btn[data-domain="${domain}"]`).classList.add('active');
    
    // Load content
    loadLearningContent(domain);
}

// Load Learning Content
function loadLearningContent(domain) {
    const contentDiv = document.getElementById('learningModuleContent');
    const domainData = capmData.domains[domain];
    
    if (!domainData) return;
    
    let html = `
        <div class="module-header">
            <h2><i class="fas ${domainData.icon}"></i> ${domainData.name}</h2>
            <p>${domainData.description}</p>
        </div>
        
        <div class="module-sections">
            <div class="module-section">
                ${domainData.content.overview}
            </div>
            
            <div class="module-section">
                ${domainData.content.keyProcesses}
            </div>
            
            <div class="module-section">
                <h3>Real-World Examples</h3>
                ${domainData.content.examples}
            </div>
            
            <div class="module-section">
                <h3>Exam Tips & Common Traps</h3>
                ${domainData.content.examTraps}
            </div>
            
            <div class="module-section">
                ${domainData.content.cheatSheet}
            </div>
        </div>
        
        <div class="module-actions">
            <button class="btn btn-success" onclick="markModuleComplete('${domain}')">
                <i class="fas fa-check"></i> Mark as Complete
            </button>
            <button class="btn btn-primary" onclick="startDomainQuiz('${domain}')">
                <i class="fas fa-question-circle"></i> Take Quiz
            </button>
        </div>
    `;
    
    contentDiv.innerHTML = html;
}

// Mark Module Complete
function markModuleComplete(domain) {
    if (!appState.user.completedModules.includes(domain)) {
        appState.user.completedModules.push(domain);
        addPoints(100, `Completed ${capmData.domains[domain].name}`);
        saveUserData();
        updateDomainProgress();
        loadDashboard();
        
        showNotification('Module completed! +100 points', 'success');
        checkBadges();
    } else {
        showNotification('Module already completed', 'info');
    }
}

// Start Domain Quiz
function startDomainQuiz(domain) {
    document.getElementById('quizDomain').value = domain;
    navigateToSection('quiz');
}

// User Profile & Gamification
function updateUserProfile() {
    document.getElementById('userLevel').textContent = appState.user.level;
    document.getElementById('userPoints').textContent = appState.user.points;
    
    // Update level based on points
    const currentLevel = levels.find(l => 
        appState.user.points >= l.minPoints && appState.user.points <= l.maxPoints
    );
    
    if (currentLevel && currentLevel.level !== appState.user.level) {
        appState.user.level = currentLevel.level;
        showNotification(`Level Up! You're now ${currentLevel.name}!`, 'success');
        saveUserData();
    }
}

function addPoints(points, reason) {
    appState.user.points += points;
    updateUserProfile();
    saveUserData();
    
    // Animate points
    const pointsBadge = document.querySelector('.points-badge span');
    pointsBadge.classList.add('pulse');
    setTimeout(() => pointsBadge.classList.remove('pulse'), 1000);
}

// Check Badges
function checkBadges() {
    badges.forEach(badge => {
        if (!appState.user.badges.includes(badge.id)) {
            let earned = false;
            
            switch(badge.requirement) {
                case 'complete_1_module':
                    earned = appState.user.completedModules.length >= 1;
                    break;
                case 'complete_5_modules':
                    earned = appState.user.completedModules.length >= 5;
                    break;
                case 'complete_1_domain':
                    earned = appState.user.completedModules.length >= 10;
                    break;
                case 'take_1_quiz':
                    earned = appState.user.quizScores.length >= 1;
                    break;
                // Add more badge checks as needed
            }
            
            if (earned) {
                appState.user.badges.push(badge.id);
                addPoints(badge.points, `Earned badge: ${badge.name}`);
                showNotification(`🏆 Badge Earned: ${badge.name}! +${badge.points} points`, 'success');
                saveUserData();
            }
        }
    });
}

// Study Streak
function checkStudyStreak() {
    const today = new Date().toDateString();
    const lastStudy = appState.user.lastStudyDate;
    
    if (lastStudy) {
        const lastDate = new Date(lastStudy);
        const daysDiff = Math.floor((new Date(today) - lastDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 1) {
            appState.user.studyStreak++;
        } else if (daysDiff > 1) {
            appState.user.studyStreak = 1;
        }
    } else {
        appState.user.studyStreak = 1;
    }
    
    appState.user.lastStudyDate = today;
    saveUserData();
}

// Domain Progress
function updateDomainProgress() {
    document.querySelectorAll('.domain-item').forEach(item => {
        const domain = item.dataset.domain;
        const isComplete = appState.user.completedModules.includes(domain);
        const progress = isComplete ? 100 : 0;
        
        const indicator = item.querySelector('.progress-indicator');
        indicator.style.background = `conic-gradient(var(--success-color) ${progress * 3.6}deg, var(--bg-tertiary) 0deg)`;
        indicator.textContent = `${progress}%`;
    });
}

// Global Search
function handleGlobalSearch(query) {
    if (query.length < 2) return;
    
    const results = [];
    query = query.toLowerCase();
    
    // Search in domains
    Object.keys(capmData.domains).forEach(key => {
        const domain = capmData.domains[key];
        if (domain.name.toLowerCase().includes(query) || 
            domain.description.toLowerCase().includes(query)) {
            results.push({
                type: 'domain',
                name: domain.name,
                domain: key
            });
        }
    });
    
    // Search in flashcards
    flashcards.forEach(card => {
        if (card.front.toLowerCase().includes(query) || 
            card.back.toLowerCase().includes(query)) {
            results.push({
                type: 'flashcard',
                name: card.front,
                domain: card.domain
            });
        }
    });
    
    // Display results (simplified)
    console.log('Search results:', results);
}

// Load Dashboard
function loadDashboard() {
    // Update stats
    document.getElementById('completedTopics').textContent = appState.user.completedModules.length;
    document.getElementById('quizzesCompleted').textContent = appState.user.quizScores.length;
    
    const avgScore = appState.user.quizScores.length > 0 
        ? Math.round(appState.user.quizScores.reduce((a, b) => a + b, 0) / appState.user.quizScores.length)
        : 0;
    document.getElementById('avgScore').textContent = avgScore + '%';
    
    const examReadiness = Math.min(100, Math.round(
        (appState.user.completedModules.length * 10) + 
        (avgScore * 0.5)
    ));
    document.getElementById('examReadiness').textContent = examReadiness + '%';
    
    // Load domain progress chart
    loadDomainProgressChart();
    
    // Load recommendations
    loadRecommendations();
    
    // Load badges
    loadBadgesGrid();
    
    // Update domain progress indicators
    updateDomainProgress();
}

// Domain Progress Chart
function loadDomainProgressChart() {
    const chartDiv = document.getElementById('domainProgressChart');
    let html = '';
    
    Object.keys(capmData.domains).forEach(key => {
        const domain = capmData.domains[key];
        const progress = appState.user.completedModules.includes(key) ? 100 : 0;
        
        html += `
            <div class="domain-progress-item">
                <div class="domain-progress-label">
                    <span><i class="fas ${domain.icon}"></i> ${domain.name}</span>
                    <span>${progress}%</span>
                </div>
                <div class="domain-progress-bar">
                    <div class="domain-progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>
        `;
    });
    
    chartDiv.innerHTML = html;
}

// Recommendations
function loadRecommendations() {
    const recsDiv = document.getElementById('recommendations');
    const recommendations = [];
    
    // Recommend incomplete domains
    Object.keys(capmData.domains).forEach(key => {
        if (!appState.user.completedModules.includes(key)) {
            recommendations.push({
                icon: 'fa-book',
                text: `Study ${capmData.domains[key].name}`,
                action: () => selectDomain(key)
            });
        }
    });
    
    // Recommend quiz if completed modules
    if (appState.user.completedModules.length > 0 && appState.user.quizScores.length === 0) {
        recommendations.push({
            icon: 'fa-question-circle',
            text: 'Take your first quiz to test your knowledge',
            action: () => navigateToSection('quiz')
        });
    }
    
    // Recommend mock exam
    if (appState.user.completedModules.length >= 5) {
        recommendations.push({
            icon: 'fa-clipboard-check',
            text: 'You\'re ready for a mock exam!',
            action: () => navigateToSection('exam')
        });
    }
    
    // Recommend study plan
    if (!localStorage.getItem('activePlan')) {
        recommendations.push({
            icon: 'fa-calendar-alt',
            text: 'Start a structured study plan',
            action: () => navigateToSection('planner')
        });
    }
    
    let html = '';
    recommendations.slice(0, 5).forEach(rec => {
        html += `
            <div class="recommendation-item" onclick='${rec.action.toString()}()'>
                <i class="fas ${rec.icon}"></i>
                <div>
                    <strong>Recommended:</strong>
                    <p>${rec.text}</p>
                </div>
            </div>
        `;
    });
    
    if (recommendations.length === 0) {
        html = '<p>Great job! You\'re making excellent progress. Keep it up!</p>';
    }
    
    recsDiv.innerHTML = html;
}

// Badges Grid
function loadBadgesGrid() {
    const gridDiv = document.getElementById('badgesGrid');
    let html = '';
    
    badges.forEach(badge => {
        const earned = appState.user.badges.includes(badge.id);
        const lockedClass = earned ? '' : 'locked';
        
        html += `
            <div class="badge-item ${lockedClass}" title="${badge.description}">
                <div class="badge-icon">
                    <i class="fas ${badge.icon}"></i>
                </div>
                <div class="badge-name">${badge.name}</div>
            </div>
        `;
    });
    
    gridDiv.innerHTML = html;
}

// Notifications
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: var(--bg-secondary);
        border-left: 4px solid var(--${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'info'}-color);
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Save User Data
function saveUserData() {
    localStorage.setItem('userPoints', appState.user.points);
    localStorage.setItem('userLevel', appState.user.level);
    localStorage.setItem('completedModules', JSON.stringify(appState.user.completedModules));
    localStorage.setItem('quizScores', JSON.stringify(appState.user.quizScores));
    localStorage.setItem('badges', JSON.stringify(appState.user.badges));
    localStorage.setItem('studyStreak', appState.user.studyStreak);
    localStorage.setItem('lastStudyDate', appState.user.lastStudyDate);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('CAPM Exam Prep - Ready to help you pass the exam! 🎓');

// Made with Bob
