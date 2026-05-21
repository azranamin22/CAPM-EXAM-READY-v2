// ===================================
// CAPM Exam Prep - Dashboard & Analytics
// ===================================

// Performance Chart (using simple canvas drawing)
function loadPerformanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const scores = appState.user.quizScores.slice(-10); // Last 10 scores
    
    if (scores.length === 0) {
        ctx.fillStyle = 'var(--text-secondary)';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('No quiz data yet. Take a quiz to see your progress!', canvas.width / 2, canvas.height / 2);
        return;
    }
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw chart
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const barWidth = chartWidth / scores.length;
    
    // Draw axes
    ctx.strokeStyle = 'var(--border-color)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
    
    // Draw bars
    scores.forEach((score, index) => {
        const barHeight = (score / 100) * chartHeight;
        const x = padding + index * barWidth + barWidth * 0.1;
        const y = canvas.height - padding - barHeight;
        const width = barWidth * 0.8;
        
        // Gradient fill
        const gradient = ctx.createLinearGradient(x, y, x, canvas.height - padding);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, width, barHeight);
        
        // Score label
        ctx.fillStyle = 'var(--text-primary)';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(score + '%', x + width / 2, y - 5);
    });
    
    // Y-axis labels
    ctx.fillStyle = 'var(--text-secondary)';
    ctx.font = '12px Arial';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 100; i += 25) {
        const y = canvas.height - padding - (i / 100) * chartHeight;
        ctx.fillText(i + '%', padding - 10, y + 5);
    }
}

// Exam Readiness Calculator
function calculateExamReadiness() {
    let readiness = 0;
    
    // Completed modules (40% weight)
    const moduleProgress = (appState.user.completedModules.length / 10) * 40;
    readiness += moduleProgress;
    
    // Quiz performance (40% weight)
    if (appState.user.quizScores.length > 0) {
        const avgScore = appState.user.quizScores.reduce((a, b) => a + b, 0) / appState.user.quizScores.length;
        const quizWeight = (avgScore / 100) * 40;
        readiness += quizWeight;
    }
    
    // Flashcard mastery (20% weight)
    const masteredCards = JSON.parse(localStorage.getItem('masteredCards')) || [];
    const flashcardProgress = Math.min(1, masteredCards.length / 40) * 20;
    readiness += flashcardProgress;
    
    return Math.round(readiness);
}

// Identify Weak Areas
function identifyWeakAreas() {
    const domainScores = {};
    
    // Analyze quiz performance by domain
    appState.user.quizScores.forEach((score, index) => {
        // This is simplified - in a real app, you'd track domain-specific scores
        const domains = Object.keys(capmData.domains);
        const domain = domains[index % domains.length];
        
        if (!domainScores[domain]) {
            domainScores[domain] = [];
        }
        domainScores[domain].push(score);
    });
    
    // Calculate average scores per domain
    const weakAreas = [];
    Object.keys(domainScores).forEach(domain => {
        const scores = domainScores[domain];
        const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
        
        if (avg < 70) {
            weakAreas.push({
                domain: domain,
                score: Math.round(avg),
                name: capmData.domains[domain].name
            });
        }
    });
    
    return weakAreas.sort((a, b) => a.score - b.score);
}

// Generate Smart Recommendations
function generateRecommendations() {
    const recommendations = [];
    const weakAreas = identifyWeakAreas();
    
    // Recommend studying weak areas
    weakAreas.slice(0, 3).forEach(area => {
        recommendations.push({
            priority: 'high',
            icon: 'fa-exclamation-triangle',
            title: `Focus on ${area.name}`,
            description: `Your average score is ${area.score}%. Review this domain to improve.`,
            action: () => selectDomain(area.domain)
        });
    });
    
    // Recommend incomplete modules
    const incompleteDomains = Object.keys(capmData.domains).filter(
        domain => !appState.user.completedModules.includes(domain)
    );
    
    if (incompleteDomains.length > 0) {
        const nextDomain = incompleteDomains[0];
        recommendations.push({
            priority: 'medium',
            icon: 'fa-book',
            title: `Continue Learning`,
            description: `Complete ${capmData.domains[nextDomain].name} module.`,
            action: () => selectDomain(nextDomain)
        });
    }
    
    // Recommend practice
    if (appState.user.quizScores.length < 5) {
        recommendations.push({
            priority: 'medium',
            icon: 'fa-question-circle',
            title: 'Take More Quizzes',
            description: 'Practice makes perfect! Take more quizzes to reinforce learning.',
            action: () => navigateToSection('quiz')
        });
    }
    
    // Recommend mock exam
    const readiness = calculateExamReadiness();
    if (readiness >= 60 && appState.user.quizScores.length >= 5) {
        recommendations.push({
            priority: 'high',
            icon: 'fa-clipboard-check',
            title: 'Ready for Mock Exam',
            description: `You're ${readiness}% ready. Take a mock exam to test your knowledge!`,
            action: () => navigateToSection('exam')
        });
    }
    
    // Recommend flashcards
    const masteredCards = JSON.parse(localStorage.getItem('masteredCards')) || [];
    if (masteredCards.length < 20) {
        recommendations.push({
            priority: 'low',
            icon: 'fa-layer-group',
            title: 'Review Flashcards',
            description: 'Reinforce key concepts with flashcards.',
            action: () => navigateToSection('flashcards')
        });
    }
    
    return recommendations;
}

// Study Time Tracker
function trackStudyTime() {
    const studyLog = JSON.parse(localStorage.getItem('studyLog')) || [];
    const today = new Date().toDateString();
    
    const todayLog = studyLog.find(log => log.date === today);
    if (todayLog) {
        todayLog.minutes += 1; // Increment by 1 minute
    } else {
        studyLog.push({
            date: today,
            minutes: 1
        });
    }
    
    // Keep only last 30 days
    if (studyLog.length > 30) {
        studyLog.shift();
    }
    
    localStorage.setItem('studyLog', JSON.stringify(studyLog));
}

// Start study time tracker (every minute)
setInterval(trackStudyTime, 60000);

// Progress Summary
function getProgressSummary() {
    const totalModules = Object.keys(capmData.domains).length;
    const completedModules = appState.user.completedModules.length;
    const moduleProgress = Math.round((completedModules / totalModules) * 100);
    
    const totalQuizzes = appState.user.quizScores.length;
    const avgQuizScore = totalQuizzes > 0 
        ? Math.round(appState.user.quizScores.reduce((a, b) => a + b, 0) / totalQuizzes)
        : 0;
    
    const masteredCards = JSON.parse(localStorage.getItem('masteredCards')) || [];
    const flashcardProgress = Math.round((masteredCards.length / flashcards.length) * 100);
    
    const examReadiness = calculateExamReadiness();
    
    return {
        moduleProgress,
        completedModules,
        totalModules,
        totalQuizzes,
        avgQuizScore,
        flashcardProgress,
        masteredCards: masteredCards.length,
        totalCards: flashcards.length,
        examReadiness,
        level: appState.user.level,
        points: appState.user.points,
        studyStreak: appState.user.studyStreak
    };
}

// Export Progress Report
function exportProgressReport() {
    const summary = getProgressSummary();
    const weakAreas = identifyWeakAreas();
    
    const report = `
CAPM Exam Preparation Progress Report
Generated: ${new Date().toLocaleDateString()}

=== OVERALL PROGRESS ===
Exam Readiness: ${summary.examReadiness}%
Level: ${summary.level}
Total Points: ${summary.points}
Study Streak: ${summary.studyStreak} days

=== LEARNING MODULES ===
Completed: ${summary.completedModules} / ${summary.totalModules} (${summary.moduleProgress}%)

=== QUIZ PERFORMANCE ===
Quizzes Taken: ${summary.totalQuizzes}
Average Score: ${summary.avgQuizScore}%

=== FLASHCARDS ===
Mastered: ${summary.masteredCards} / ${summary.totalCards} (${summary.flashcardProgress}%)

=== WEAK AREAS ===
${weakAreas.length > 0 ? weakAreas.map(area => `- ${area.name}: ${area.score}%`).join('\n') : 'No weak areas identified'}

=== RECOMMENDATIONS ===
${generateRecommendations().slice(0, 5).map((rec, i) => `${i + 1}. ${rec.title}: ${rec.description}`).join('\n')}

Keep up the great work! 🎓
    `;
    
    return report;
}

// Print Progress Report
function printProgressReport() {
    const report = exportProgressReport();
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>CAPM Progress Report</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                pre { white-space: pre-wrap; }
            </style>
        </head>
        <body>
            <pre>${report}</pre>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

console.log('Dashboard & Analytics loaded successfully!');

// Made with Bob
