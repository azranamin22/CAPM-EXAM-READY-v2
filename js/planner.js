// ===================================
// CAPM Exam Prep - Study Planner
// ===================================

let plannerState = {
    activePlan: localStorage.getItem('activePlan') || null,
    currentDay: parseInt(localStorage.getItem('currentDay')) || 1,
    completedDays: JSON.parse(localStorage.getItem('completedDays')) || [],
    startDate: localStorage.getItem('planStartDate') || null
};

// Initialize Planner
document.addEventListener('DOMContentLoaded', () => {
    setupPlannerEventListeners();
    loadActivePlan();
});

function setupPlannerEventListeners() {
    // Plan selection buttons
    document.querySelectorAll('.select-plan').forEach(btn => {
        btn.addEventListener('click', () => {
            const plan = btn.dataset.plan;
            startPlan(plan);
        });
    });
    
    // Day navigation
    const prevDayBtn = document.getElementById('prevDay');
    if (prevDayBtn) {
        prevDayBtn.addEventListener('click', () => changeDay(-1));
    }
    
    const nextDayBtn = document.getElementById('nextDay');
    if (nextDayBtn) {
        nextDayBtn.addEventListener('click', () => changeDay(1));
    }
    
    const completeDayBtn = document.getElementById('completeDay');
    if (completeDayBtn) {
        completeDayBtn.addEventListener('click', completeDay);
    }
}

// Start Plan
function startPlan(planType) {
    plannerState.activePlan = planType;
    plannerState.currentDay = 1;
    plannerState.completedDays = [];
    plannerState.startDate = new Date().toISOString();
    
    savePlannerState();
    loadActivePlan();
    
    // Award points for starting plan
    addPoints(100, 'Started study plan');
    showNotification('Study plan started! Good luck! 🎯', 'success');
    
    // Check badge
    if (!appState.user.badges.includes(11)) {
        appState.user.badges.push(11);
        const badge = badges.find(b => b.id === 11);
        addPoints(badge.points, `Earned badge: ${badge.name}`);
        showNotification(`🏆 Badge Earned: ${badge.name}!`, 'success');
        saveUserData();
    }
}

// Load Active Plan
function loadActivePlan() {
    if (!plannerState.activePlan) {
        document.querySelector('.plan-selector').style.display = 'grid';
        document.getElementById('activePlan').style.display = 'none';
        return;
    }
    
    document.querySelector('.plan-selector').style.display = 'none';
    document.getElementById('activePlan').style.display = 'block';
    
    const plan = studyPlans[plannerState.activePlan];
    
    // Update header
    document.getElementById('planTitle').innerHTML = `
        <i class="fas fa-calendar-alt"></i> ${plan.name}
        <button class="btn btn-secondary" onclick="resetPlan()" style="margin-left: 1rem;">
            <i class="fas fa-redo"></i> Change Plan
        </button>
    `;
    
    document.getElementById('currentDay').textContent = plannerState.currentDay;
    document.getElementById('totalDays').textContent = plan.duration;
    
    const progress = (plannerState.currentDay / plan.duration) * 100;
    document.getElementById('planProgressBar').style.width = progress + '%';
    
    // Load daily tasks
    loadDailyTasks();
}

// Load Daily Tasks
function loadDailyTasks() {
    const plan = studyPlans[plannerState.activePlan];
    const dayData = plan.days[plannerState.currentDay - 1];
    
    if (!dayData) return;
    
    const tasksDiv = document.getElementById('dailyTasks');
    const isCompleted = plannerState.completedDays.includes(plannerState.currentDay);
    
    let html = `
        <div class="day-header">
            <h3>Day ${plannerState.currentDay}: ${dayData.title}</h3>
            ${isCompleted ? '<span class="badge badge-success"><i class="fas fa-check"></i> Completed</span>' : ''}
        </div>
        <div class="task-list">
    `;
    
    dayData.tasks.forEach((task, index) => {
        const taskId = `day${plannerState.currentDay}-task${index}`;
        const taskCompleted = localStorage.getItem(taskId) === 'true';
        
        html += `
            <div class="task-item ${taskCompleted ? 'completed' : ''}">
                <div class="task-checkbox ${taskCompleted ? 'checked' : ''}" 
                     onclick="toggleTask('${taskId}', ${index})">
                    ${taskCompleted ? '<i class="fas fa-check"></i>' : ''}
                </div>
                <div class="task-content">
                    <strong>${getTaskIcon(task.type)} ${task.title}</strong>
                    ${task.count ? `<span class="task-meta">${task.count} items</span>` : ''}
                </div>
                ${getTaskAction(task)}
            </div>
        `;
    });
    
    html += '</div>';
    tasksDiv.innerHTML = html;
    
    // Update navigation buttons
    document.getElementById('prevDay').disabled = plannerState.currentDay === 1;
    document.getElementById('nextDay').disabled = plannerState.currentDay === plan.duration;
    
    const allTasksCompleted = dayData.tasks.every((task, index) => {
        const taskId = `day${plannerState.currentDay}-task${index}`;
        return localStorage.getItem(taskId) === 'true';
    });
    
    document.getElementById('completeDay').disabled = !allTasksCompleted || isCompleted;
}

// Get Task Icon
function getTaskIcon(type) {
    const icons = {
        'learn': '<i class="fas fa-book"></i>',
        'quiz': '<i class="fas fa-question-circle"></i>',
        'flashcards': '<i class="fas fa-layer-group"></i>',
        'review': '<i class="fas fa-redo"></i>',
        'exam': '<i class="fas fa-clipboard-check"></i>',
        'practice': '<i class="fas fa-pencil-alt"></i>',
        'final': '<i class="fas fa-flag-checkered"></i>'
    };
    return icons[type] || '<i class="fas fa-tasks"></i>';
}

// Get Task Action
function getTaskAction(task) {
    let action = '';
    
    switch(task.type) {
        case 'learn':
            action = `<button class="btn btn-sm btn-primary" onclick="selectDomain('${task.domain}')">Start</button>`;
            break;
        case 'quiz':
            action = `<button class="btn btn-sm btn-primary" onclick="startDomainQuiz('${task.domain}')">Take Quiz</button>`;
            break;
        case 'flashcards':
            action = `<button class="btn btn-sm btn-primary" onclick="navigateToSection('flashcards')">Review</button>`;
            break;
        case 'exam':
            action = `<button class="btn btn-sm btn-primary" onclick="navigateToSection('exam')">Start Exam</button>`;
            break;
        case 'review':
            action = `<button class="btn btn-sm btn-primary" onclick="navigateToSection('learn')">Review</button>`;
            break;
    }
    
    return action;
}

// Toggle Task
function toggleTask(taskId, taskIndex) {
    const currentState = localStorage.getItem(taskId) === 'true';
    localStorage.setItem(taskId, !currentState);
    
    if (!currentState) {
        addPoints(20, 'Completed task');
    }
    
    loadDailyTasks();
}

// Change Day
function changeDay(direction) {
    const plan = studyPlans[plannerState.activePlan];
    const newDay = plannerState.currentDay + direction;
    
    if (newDay >= 1 && newDay <= plan.duration) {
        plannerState.currentDay = newDay;
        savePlannerState();
        loadActivePlan();
    }
}

// Complete Day
function completeDay() {
    if (!plannerState.completedDays.includes(plannerState.currentDay)) {
        plannerState.completedDays.push(plannerState.currentDay);
        addPoints(100, `Completed Day ${plannerState.currentDay}`);
        showNotification(`Day ${plannerState.currentDay} completed! +100 points 🎉`, 'success');
        
        // Check if plan is complete
        const plan = studyPlans[plannerState.activePlan];
        if (plannerState.completedDays.length === plan.duration) {
            showNotification('🎊 Congratulations! You completed the entire study plan!', 'success');
            addPoints(500, 'Completed study plan');
            
            // Check for 7-day streak badge
            if (plan.duration === 7 && !appState.user.badges.includes(12)) {
                appState.user.badges.push(12);
                const badge = badges.find(b => b.id === 12);
                addPoints(badge.points, `Earned badge: ${badge.name}`);
                showNotification(`🏆 Badge Earned: ${badge.name}!`, 'success');
                saveUserData();
            }
        }
        
        savePlannerState();
        
        // Move to next day if not last day
        if (plannerState.currentDay < plan.duration) {
            setTimeout(() => {
                plannerState.currentDay++;
                savePlannerState();
                loadActivePlan();
            }, 1500);
        }
    }
}

// Reset Plan
function resetPlan() {
    if (confirm('Are you sure you want to change your study plan? Your current progress will be saved.')) {
        plannerState.activePlan = null;
        savePlannerState();
        loadActivePlan();
    }
}

// Save Planner State
function savePlannerState() {
    localStorage.setItem('activePlan', plannerState.activePlan);
    localStorage.setItem('currentDay', plannerState.currentDay);
    localStorage.setItem('completedDays', JSON.stringify(plannerState.completedDays));
    localStorage.setItem('planStartDate', plannerState.startDate);
}

// Calculate Days Since Start
function getDaysSinceStart() {
    if (!plannerState.startDate) return 0;
    
    const start = new Date(plannerState.startDate);
    const now = new Date();
    const diffTime = Math.abs(now - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
}

// Check if on schedule
function isOnSchedule() {
    const daysSinceStart = getDaysSinceStart();
    return plannerState.currentDay >= daysSinceStart;
}

// Get Plan Statistics
function getPlanStatistics() {
    if (!plannerState.activePlan) return null;
    
    const plan = studyPlans[plannerState.activePlan];
    const completionRate = (plannerState.completedDays.length / plan.duration) * 100;
    const daysSinceStart = getDaysSinceStart();
    const onSchedule = isOnSchedule();
    
    return {
        planName: plan.name,
        currentDay: plannerState.currentDay,
        totalDays: plan.duration,
        completedDays: plannerState.completedDays.length,
        completionRate: Math.round(completionRate),
        daysSinceStart,
        onSchedule,
        estimatedCompletion: new Date(
            new Date(plannerState.startDate).getTime() + 
            (plan.duration * 24 * 60 * 60 * 1000)
        ).toLocaleDateString()
    };
}

console.log('Study Planner loaded successfully!');

// Made with Bob
