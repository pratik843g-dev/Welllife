// ============================================
// PART 1: DATA STRUCTURES & INITIALIZATION
// Copy this into app.js first
// ============================================

let financeData = { categories: [], transactions: [] };
let habitData = { habits: [], stats: { points: 0, level: 1, streak: 0, lastActive: null, badges: [] } };
let moodData = { entries: [], selectedMood: null, selectedEmoji: null };
let fitnessData = { workouts: [] };
let productivityData = {
    tasks: [],
    timerState: { minutes: 25, seconds: 0, isRunning: false, isWorkSession: true, interval: null }
};

const badges = [
    { id: 'first', icon: '🌱', name: 'First Step', desc: 'Create first habit', req: () => habitData.habits.length >= 1 },
    { id: 'five', icon: '🎯', name: 'Habit Master', desc: '5 habits', req: () => habitData.habits.length >= 5 },
    { id: 'complete', icon: '✅', name: 'Started', desc: 'Complete any habit', req: () => habitData.habits.some(h => h.completions > 0) },
    { id: 'week', icon: '🔥', name: 'Week Warrior', desc: '7 day streak', req: () => habitData.stats.streak >= 7 },
    { id: 'points100', icon: '💯', name: 'Century', desc: '100 points', req: () => habitData.stats.points >= 100 },
    { id: 'level5', icon: '⭐', name: 'Rising Star', desc: 'Level 5', req: () => habitData.stats.level >= 5 }
];

document.addEventListener('DOMContentLoaded', () => {
    loadAllData();
    setupNavigation();
    updateAllUI();
    showNotification('Welcome to LifeHub! 🌟', 'success');
});

function loadAllData() {
    const savedFinance = localStorage.getItem('lifehub_finance');
    const savedHabits = localStorage.getItem('lifehub_habits');
    const savedMood = localStorage.getItem('lifehub_mood');
    const savedFitness = localStorage.getItem('lifehub_fitness');
    const savedTasks = localStorage.getItem('lifehub_tasks');
    if (savedFinance) financeData = JSON.parse(savedFinance);
    if (savedHabits) habitData = JSON.parse(savedHabits);
    if (savedMood) moodData = JSON.parse(savedMood);
    if (savedFitness) fitnessData = JSON.parse(savedFitness);
    if (savedTasks) productivityData.tasks = JSON.parse(savedTasks);
}

function saveAllData() {
    localStorage.setItem('lifehub_finance', JSON.stringify(financeData));
    localStorage.setItem('lifehub_habits', JSON.stringify(habitData));
    localStorage.setItem('lifehub_mood', JSON.stringify(moodData));
    localStorage.setItem('lifehub_fitness', JSON.stringify(fitnessData));
    localStorage.setItem('lifehub_tasks', JSON.stringify(productivityData.tasks));
}

function updateAllUI() {
    updateFinanceUI();
    updateHabitsUI();
    updateMoodUI();
    updateFitnessUI();
    updateProductivityUI();
}

function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => navigateToSection(item.dataset.section));
    });
    document.querySelectorAll('.dashboard-card[data-nav]').forEach(card => {
        card.addEventListener('click', () => navigateToSection(card.dataset.nav));
    });
}

function navigateToSection(sectionName) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById(sectionName).classList.add('active');
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
    updateAllUI();
}
// ============================================
// PART 2: FINANCE & HABITS MODULES
// Copy this after Part 1
// ============================================

// FINANCE FUNCTIONS
function addCategory() {
    const name = document.getElementById('category-name').value.trim();
    const budget = parseFloat(document.getElementById('category-budget').value);
    if (!name || !budget || budget <= 0) {
        showNotification('Please enter valid category details', 'warning');
        return;
    }
    financeData.categories.push({ id: Date.now(), name, budget, spent: 0 });
    document.getElementById('category-name').value = '';
    document.getElementById('category-budget').value = '';
    saveAllData();
    updateFinanceUI();
    showNotification(`Category "${name}" added!`, 'success');
}

function addExpense() {
    const categoryId = parseInt(document.getElementById('expense-category').value);
    const description = document.getElementById('expense-description').value.trim();
    const amount = parseFloat(document.getElementById('expense-amount').value);
    if (!categoryId || !description || !amount || amount <= 0) {
        showNotification('Please fill all expense details', 'warning');
        return;
    }
    const category = financeData.categories.find(c => c.id === categoryId);
    if (!category) return;
    financeData.transactions.unshift({
        id: Date.now(), categoryId, categoryName: category.name, description, amount, date: new Date().toISOString()
    });
    category.spent += amount;
    document.getElementById('expense-category').value = '';
    document.getElementById('expense-description').value = '';
    document.getElementById('expense-amount').value = '';
    const percentage = (category.spent / category.budget) * 100;
    if (percentage >= 100) showNotification(`⚠️ Budget exceeded: ${category.name}!`, 'error');
    else if (percentage >= 80) showNotification(`⚠️ ${category.name}: ${percentage.toFixed(0)}% used`, 'warning');
    saveAllData();
    updateFinanceUI();
    showNotification('Expense added!', 'success');
}

function deleteTransaction(id) {
    const transaction = financeData.transactions.find(t => t.id === id);
    if (!transaction) return;
    const category = financeData.categories.find(c => c.id === transaction.categoryId);
    if (category) category.spent -= transaction.amount;
    financeData.transactions = financeData.transactions.filter(t => t.id !== id);
    saveAllData();
    updateFinanceUI();
}

function deleteCategory(id) {
    const category = financeData.categories.find(c => c.id === id);
    if (!category || !confirm(`Delete "${category.name}"?`)) return;
    financeData.transactions = financeData.transactions.filter(t => t.categoryId !== id);
    financeData.categories = financeData.categories.filter(c => c.id !== id);
    saveAllData();
    updateFinanceUI();
}

function updateFinanceUI() {
    const totalBudget = financeData.categories.reduce((sum, c) => sum + c.budget, 0);
    const totalSpent = financeData.categories.reduce((sum, c) => sum + c.spent, 0);
    document.getElementById('total-budget').textContent = `$${totalBudget.toFixed(2)}`;
    document.getElementById('total-spent').textContent = `$${totalSpent.toFixed(2)}`;
    document.getElementById('total-remaining').textContent = `$${(totalBudget - totalSpent).toFixed(2)}`;
    document.getElementById('dash-budget').textContent = `$${totalBudget.toFixed(0)}`;
    document.getElementById('category-count').textContent = financeData.categories.length;
    
    renderSpendingChart();
    
    const catList = document.getElementById('categories-list');
    if (financeData.categories.length === 0) {
        catList.innerHTML = '<div class="empty-state"><div class="empty-icon">📂</div><p>No categories yet</p></div>';
    } else {
        catList.innerHTML = financeData.categories.map(cat => {
            const percentage = (cat.spent / cat.budget) * 100;
            let progressClass = percentage >= 100 ? 'danger' : percentage >= 80 ? 'warning' : '';
            return `
                <div class="category-item">
                    <div class="category-info">
                        <div class="category-name">${cat.name}</div>
                        <div class="category-budget">$${cat.spent.toFixed(2)} / $${cat.budget.toFixed(2)}</div>
                        <div class="progress-bar">
                            <div class="progress-fill ${progressClass}" style="width: ${Math.min(percentage, 100)}%"></div>
                        </div>
                    </div>
                    <button class="btn btn-danger" onclick="deleteCategory(${cat.id})">Delete</button>
                </div>
            `;
        }).join('');
    }
    
    const transList = document.getElementById('transactions-list');
    if (financeData.transactions.length === 0) {
        transList.innerHTML = '<div class="empty-state"><div class="empty-icon">💳</div><p>No transactions yet</p></div>';
    } else {
        transList.innerHTML = financeData.transactions.slice(0, 10).map(t => `
            <div class="transaction-item">
                <div class="transaction-info">
                    <div class="transaction-desc">${t.description}</div>
                    <div class="transaction-meta">${t.categoryName} • ${new Date(t.date).toLocaleString()}</div>
                </div>
                <span class="transaction-amount">$${t.amount.toFixed(2)}</span>
                <button class="btn btn-danger" onclick="deleteTransaction(${t.id})">×</button>
            </div>
        `).join('');
    }
    
    const select = document.getElementById('expense-category');
    if (financeData.categories.length === 0) {
        select.innerHTML = '<option value="">No categories available</option>';
        select.disabled = true;
    } else {
        select.disabled = false;
        select.innerHTML = '<option value="">Select category</option>' +
            financeData.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }
}

// HABIT FUNCTIONS
function addHabit() {
    const name = document.getElementById('habit-name').value.trim();
    if (!name) {
        showNotification('Enter a habit name', 'warning');
        return;
    }
    habitData.habits.push({ id: Date.now(), name, completions: 0, streak: 0, completedDates: [] });
    document.getElementById('habit-name').value = '';
    saveAllData();
    updateHabitsUI();
    checkBadges();
    showNotification(`Habit "${name}" added!`, 'success');
}

function toggleHabit(id) {
    const habit = habitData.habits.find(h => h.id === id);
    if (!habit) return;
    const today = new Date().toDateString();
    const idx = habit.completedDates.findIndex(d => new Date(d).toDateString() === today);
    if (idx > -1) {
        habit.completedDates.splice(idx, 1);
        habit.completions--;
        habitData.stats.points = Math.max(0, habitData.stats.points - 10);
    } else {
        habit.completedDates.push(new Date().toISOString());
        habit.completions++;
        habitData.stats.points += 10;
        const sorted = habit.completedDates.map(d => new Date(d)).sort((a, b) => b - a);
        let streak = 1;
        for (let i = 0; i < sorted.length - 1; i++) {
            const diff = Math.floor((sorted[i] - sorted[i + 1]) / 86400000);
            if (diff === 1) streak++;
            else break;
        }
        habit.streak = streak;
        const newLevel = Math.floor(habitData.stats.points / 100) + 1;
        if (newLevel > habitData.stats.level) {
            habitData.stats.level = newLevel;
            showNotification(`Level Up! Now Level ${newLevel}! 🎊`, 'achievement');
        }
        showNotification('+10 Points! 🎉', 'success');
    }
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const completedToday = habitData.habits.some(h => h.completedDates.some(d => new Date(d).toDateString() === today));
    if (completedToday && habitData.stats.lastActive !== today) {
        if (habitData.stats.lastActive === yesterday) habitData.stats.streak++;
        else habitData.stats.streak = 1;
        habitData.stats.lastActive = today;
    } else if (habitData.stats.lastActive !== today && habitData.stats.lastActive !== yesterday) {
        habitData.stats.streak = 0;
    }
    saveAllData();
    updateHabitsUI();
    checkBadges();
}

function deleteHabit(id) {
    const habit = habitData.habits.find(h => h.id === id);
    if (!habit || !confirm(`Delete "${habit.name}"?`)) return;
    habitData.habits = habitData.habits.filter(h => h.id !== id);
    saveAllData();
    updateHabitsUI();
}

function checkBadges() {
    badges.forEach(badge => {
        if (!habitData.stats.badges.includes(badge.id) && badge.req()) {
            habitData.stats.badges.push(badge.id);
            setTimeout(() => {
                showNotification(`Achievement: ${badge.name}! 🏆`, 'achievement');
                habitData.stats.points += 25;
                saveAllData();
                updateHabitsUI();
            }, 300);
        }
    });
}

function updateHabitsUI() {
    document.getElementById('habit-level').textContent = habitData.stats.level;
    document.getElementById('habit-points').textContent = habitData.stats.points;
    document.getElementById('habit-streak').textContent = habitData.stats.streak;
    document.getElementById('habit-badges').textContent = habitData.stats.badges.length;
    document.getElementById('dash-habits').textContent = habitData.habits.length;
    document.getElementById('total-points').textContent = habitData.stats.points;
    document.getElementById('streak-days').textContent = habitData.stats.streak;
    
    renderHabitsChart();
    
    const habitsList = document.getElementById('habits-list');
    if (habitData.habits.length === 0) {
        habitsList.innerHTML = '<div class="empty-state"><div class="empty-icon">🎯</div><p>No habits yet</p></div>';
    } else {
        const today = new Date().toDateString();
        habitsList.innerHTML = habitData.habits.map(habit => {
            const isCompleted = habit.completedDates.some(d => new Date(d).toDateString() === today);
            return `
                <div class="habit-item ${isCompleted ? 'completed' : ''}">
                    <div class="habit-checkbox ${isCompleted ? 'checked' : ''}" onclick="toggleHabit(${habit.id})">
                        ${isCompleted ? '✓' : ''}
                    </div>
                    <div class="habit-info">
                        <div class="habit-name">${habit.name}</div>
                        <div class="habit-stats">
                            <span>✅ ${habit.completions} times</span>
                            ${habit.streak > 0 ? `<span class="streak-badge">🔥 ${habit.streak} days</span>` : ''}
                        </div>
                    </div>
                    <button class="btn btn-danger" onclick="deleteHabit(${habit.id})">Delete</button>
                </div>
            `;
        }).join('');
    }
    
    document.getElementById('badges-grid').innerHTML = badges.map(badge => {
        const earned = habitData.stats.badges.includes(badge.id);
        return `
            <div class="badge-item ${earned ? 'earned' : 'locked'}">
                <div class="badge-icon">${badge.icon}</div>
                <div class="badge-name">${badge.name}</div>
                <div class="badge-desc">${badge.desc}</div>
            </div>
        `;
    }).join('');
}
// ============================================
// PART 3: MOOD, FITNESS & PRODUCTIVITY
// Copy this after Part 2
// ============================================

// MOOD FUNCTIONS
function setMood(mood, emoji) {
    moodData.selectedMood = mood;
    moodData.selectedEmoji = emoji;
    document.querySelectorAll('.mood-option').forEach(opt => opt.classList.remove('selected'));
    document.querySelector(`[data-mood="${mood}"]`).classList.add('selected');
}

function saveMood() {
    if (!moodData.selectedMood) {
        showNotification('Please select a mood', 'warning');
        return;
    }
    const note = document.getElementById('mood-note').value.trim();
    moodData.entries.unshift({
        id: Date.now(), mood: moodData.selectedMood, emoji: moodData.selectedEmoji, note, date: new Date().toISOString()
    });
    document.getElementById('mood-note').value = '';
    moodData.selectedMood = null;
    moodData.selectedEmoji = null;
    document.querySelectorAll('.mood-option').forEach(opt => opt.classList.remove('selected'));
    saveAllData();
    updateMoodUI();
    showNotification('Mood saved!', 'success');
}

function deleteMoodEntry(id) {
    moodData.entries = moodData.entries.filter(e => e.id !== id);
    saveAllData();
    updateMoodUI();
}

function updateMoodUI() {
    const todayMood = moodData.entries.find(e => new Date(e.date).toDateString() === new Date().toDateString());
    document.getElementById('dash-mood').textContent = todayMood ? todayMood.emoji : '😊';
    
    renderMoodChart();
    
    const history = document.getElementById('mood-history');
    if (moodData.entries.length === 0) {
        history.innerHTML = '<div class="empty-state"><div class="empty-icon">📝</div><p>No mood entries yet</p></div>';
    } else {
        history.innerHTML = moodData.entries.slice(0, 10).map(entry => `
            <div class="mood-entry">
                <div class="mood-entry-header">
                    <span class="mood-emoji-display">${entry.emoji}</span>
                    <span class="mood-date">${new Date(entry.date).toLocaleString()}</span>
                </div>
                ${entry.note ? `<div class="mood-note-text">${entry.note}</div>` : ''}
                <button class="btn btn-danger" onclick="deleteMoodEntry(${entry.id})" style="margin-top: 10px;">Delete</button>
            </div>
        `).join('');
    }
    
    const calendar = document.getElementById('mood-calendar');
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date(Date.now() - i * 86400000);
        const dateStr = date.toDateString();
        const entry = moodData.entries.find(e => new Date(e.date).toDateString() === dateStr);
        days.push(`<div class="calendar-day ${entry ? 'has-mood' : ''}" title="${dateStr}">${entry ? entry.emoji : ''}</div>`);
    }
    calendar.innerHTML = days.join('');
}

// FITNESS FUNCTIONS
function addWorkout() {
    const type = document.getElementById('workout-type').value;
    const duration = parseInt(document.getElementById('workout-duration').value);
    const calories = parseInt(document.getElementById('workout-calories').value) || 0;
    const notes = document.getElementById('workout-notes').value.trim();
    if (!type || !duration || duration <= 0) {
        showNotification('Please fill workout details', 'warning');
        return;
    }
    fitnessData.workouts.unshift({ id: Date.now(), type, duration, calories, notes, date: new Date().toISOString() });
    document.getElementById('workout-type').value = '';
    document.getElementById('workout-duration').value = '';
    document.getElementById('workout-calories').value = '';
    document.getElementById('workout-notes').value = '';
    saveAllData();
    updateFitnessUI();
    showNotification('Workout logged! 💪', 'success');
}

function deleteWorkout(id) {
    fitnessData.workouts = fitnessData.workouts.filter(w => w.id !== id);
    saveAllData();
    updateFitnessUI();
}

function updateFitnessUI() {
    const totalWorkouts = fitnessData.workouts.length;
    const totalMinutes = fitnessData.workouts.reduce((sum, w) => sum + w.duration, 0);
    const totalCalories = fitnessData.workouts.reduce((sum, w) => sum + w.calories, 0);
    const weekAgo = Date.now() - 7 * 86400000;
    const workoutsThisWeek = fitnessData.workouts.filter(w => new Date(w.date) > weekAgo).length;
    const monthAgo = Date.now() - 30 * 86400000;
    const workoutsThisMonth = fitnessData.workouts.filter(w => new Date(w.date) > monthAgo).length;
    document.getElementById('total-workouts').textContent = totalWorkouts;
    document.getElementById('total-minutes').textContent = totalMinutes;
    document.getElementById('total-calories').textContent = totalCalories;
    document.getElementById('workouts-this-month').textContent = workoutsThisMonth;
    document.getElementById('dash-workouts').textContent = workoutsThisWeek;
    
    renderFitnessChart();
    
    const workoutsList = document.getElementById('workouts-list');
    if (fitnessData.workouts.length === 0) {
        workoutsList.innerHTML = '<div class="empty-state"><div class="empty-icon">🏃</div><p>No workouts logged yet</p></div>';
    } else {
        const typeIcons = { running: '🏃', cycling: '🚴', swimming: '🏊', gym: '🏋️', yoga: '🧘', walking: '🚶', sports: '⚽' };
        workoutsList.innerHTML = fitnessData.workouts.slice(0, 10).map(workout => `
            <div class="workout-item">
                <div class="workout-header">
                    <span class="workout-type">${typeIcons[workout.type] || '🏃'} ${workout.type}</span>
                    <span>${new Date(workout.date).toLocaleString()}</span>
                </div>
                <div class="workout-stats">
                    <span>⏱️ ${workout.duration} min</span>
                    ${workout.calories > 0 ? `<span>🔥 ${workout.calories} cal</span>` : ''}
                </div>
                ${workout.notes ? `<div style="margin-top: 8px; color: #666;">${workout.notes}</div>` : ''}
                <button class="btn btn-danger" onclick="deleteWorkout(${workout.id})" style="margin-top: 10px;">Delete</button>
            </div>
        `).join('');
    }
}

// PRODUCTIVITY FUNCTIONS
function addTask() {
    const title = document.getElementById('task-title').value.trim();
    const priority = document.getElementById('task-priority').value;
    const due = document.getElementById('task-due').value;
    if (!title) {
        showNotification('Enter a task title', 'warning');
        return;
    }
    productivityData.tasks.push({
        id: Date.now(), title, priority, due: due || null, completed: false, createdAt: new Date().toISOString()
    });
    document.getElementById('task-title').value = '';
    document.getElementById('task-priority').value = 'medium';
    document.getElementById('task-due').value = '';
    saveAllData();
    updateProductivityUI();
    showNotification('Task added!', 'success');
}

function toggleTask(id) {
    const task = productivityData.tasks.find(t => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    if (task.completed) {
        task.completedAt = new Date().toISOString();
    } else {
        delete task.completedAt;
    }
    saveAllData();
    updateProductivityUI();
}

function deleteTask(id) {
    productivityData.tasks = productivityData.tasks.filter(t => t.id !== id);
    saveAllData();
    updateProductivityUI();
}

let currentFilter = 'all';
function filterTasks(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    updateTasksList();
}

function updateProductivityUI() {
    const completed = productivityData.tasks.filter(t => t.completed).length;
    const pending = productivityData.tasks.filter(t => !t.completed).length;
    const total = productivityData.tasks.length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    const today = new Date().toDateString();
    const tasksToday = productivityData.tasks.filter(t => t.due && new Date(t.due).toDateString() === today).length;
    document.getElementById('tasks-completed').textContent = completed;
    document.getElementById('tasks-pending').textContent = pending;
    document.getElementById('productivity-rate').textContent = rate + '%';
    document.getElementById('dash-tasks').textContent = tasksToday;
    
    renderProductivityChart();
    updateTasksList();
}

function updateTasksList() {
    const container = document.getElementById('tasks-list');
    let filteredTasks = productivityData.tasks;
    if (currentFilter === 'active') filteredTasks = productivityData.tasks.filter(t => !t.completed);
    else if (currentFilter === 'completed') filteredTasks = productivityData.tasks.filter(t => t.completed);
    if (filteredTasks.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-icon">✅</div><p>No tasks here</p></div>';
        return;
    }
    container.innerHTML = filteredTasks.map(task => {
        const dueText = task.due ? new Date(task.due).toLocaleDateString() : '';
        return `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})">
                <div class="task-content">
                    <div class="task-title">${task.title}</div>
                    <div class="task-meta">
                        <span class="priority-badge priority-${task.priority}">
                            ${task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢'} ${task.priority}
                        </span>
                        ${dueText ? `<span>📅 ${dueText}</span>` : ''}
                    </div>
                </div>
                <button class="btn btn-danger" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
    }).join('');
}
// PART 4: TIMER & NOTIFICATIONS - Copy after Part 3

function startTimer() {
    if (productivityData.timerState.isRunning) return;
    productivityData.timerState.isRunning = true;
    productivityData.timerState.interval = setInterval(() => {
        if (productivityData.timerState.seconds === 0) {
            if (productivityData.timerState.minutes === 0) {
                timerComplete();
                return;
            }
            productivityData.timerState.minutes--;
            productivityData.timerState.seconds = 59;
        } else {
            productivityData.timerState.seconds--;
        }
        updateTimerDisplay();
    }, 1000);
}

function pauseTimer() {
    productivityData.timerState.isRunning = false;
    clearInterval(productivityData.timerState.interval);
}

function resetTimer() {
    pauseTimer();
    productivityData.timerState.minutes = productivityData.timerState.isWorkSession ? 25 : 5;
    productivityData.timerState.seconds = 0;
    updateTimerDisplay();
}

function timerComplete() {
    pauseTimer();
    productivityData.timerState.isWorkSession = !productivityData.timerState.isWorkSession;
    productivityData.timerState.minutes = productivityData.timerState.isWorkSession ? 25 : 5;
    productivityData.timerState.seconds = 0;
    updateTimerDisplay();
    showNotification(productivityData.timerState.isWorkSession ? 'Break over! Time to work! 💼' : 'Work complete! Take a break! ☕', 'success');
}

function updateTimerDisplay() {
    const mins = String(productivityData.timerState.minutes).padStart(2, '0');
    const secs = String(productivityData.timerState.seconds).padStart(2, '0');
    document.getElementById('timer-display').textContent = `${mins}:${secs}`;
    document.getElementById('timer-mode').textContent = productivityData.timerState.isWorkSession ? 'Work Session' : 'Break Time';
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✅' : type === 'warning' ? '⚠️' : type === 'error' ? '❌' : '🏆'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    document.getElementById('notification-container').appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// ============================================
// CHARTS AND ANALYTICS
// ============================================

// Chart view state
let chartViews = {
    finance: 'bar',
    habits: 'line',
    fitness: 'line',
    productivity: 'line'
};

// Generic Line Chart Renderer
function renderLineChart(container, data, config = {}) {
    const { 
        color = '#667eea', 
        label = 'Value',
        showArea = true,
        showGrid = true 
    } = config;
    
    if (!data || data.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: #999;">No data yet</div>';
        return;
    }
    
    const maxValue = Math.max(...data.map(d => d.value), 1);
    const points = data.map((d, i) => ({
        x: (i / (data.length - 1)) * 100,
        y: 100 - ((d.value / maxValue) * 100),
        label: d.label,
        value: d.value,
        raw: d.raw || d.value
    }));
    
    // Create SVG path
    const pathData = points.map((p, i) => 
        `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`
    ).join(' ');
    
    // Create area path
    const areaData = `M 0,100 L ${pathData.substring(2)} L 100,100 Z`;
    
    // Build grid lines
    const gridLines = showGrid ? [0, 25, 50, 75, 100].map(y => 
        `<line x1="0" y1="${y}" x2="100" y2="${y}" class="grid-line" />`
    ).join('') : '';
    
    container.innerHTML = `
        <div class="line-chart">
            <div class="line-canvas">
                <svg class="line-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                    ${gridLines}
                    ${showArea ? `<path d="${areaData}" class="line-area" style="fill: ${color};" />` : ''}
                    <path d="${pathData}" class="line-stroke" style="stroke: ${color};" />
                </svg>
                <svg class="line-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" style="position: absolute; top: 0; left: 0;">
                    ${points.map(p => 
                        `<circle cx="${p.x}" cy="${p.y}" r="5" class="line-point" 
                         onmouseover="showTooltip(event, '${p.label}: ${p.raw}')" 
                         onmouseout="hideTooltip()" style="fill: ${color};" />`
                    ).join('')}
                </svg>
            </div>
        </div>
        <div class="line-labels">
            ${data.map(d => `<div class="line-label">${d.label}</div>`).join('')}
        </div>
        <div id="chart-tooltip" class="tooltip"></div>
    `;
}

function showTooltip(event, text) {
    const tooltip = document.getElementById('chart-tooltip');
    if (!tooltip) return;
    tooltip.textContent = text;
    tooltip.classList.add('show');
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = rect.left + 'px';
    tooltip.style.top = (rect.top - 40) + 'px';
}

function hideTooltip() {
    const tooltip = document.getElementById('chart-tooltip');
    if (tooltip) tooltip.classList.remove('show');
}

// Finance Charts
function renderSpendingChart() {
    const container = document.getElementById('spending-chart');
    if (!container) return;
    
    if (financeData.categories.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: #999;">No spending data yet</div>';
        return;
    }
    
    const maxSpent = Math.max(...financeData.categories.map(c => c.spent), 1);
    container.innerHTML = `
        <div class="bar-chart">
            ${financeData.categories.map(cat => {
                const height = (cat.spent / maxSpent) * 100;
                return `
                    <div class="bar" style="height: ${height}%">
                        <div class="bar-value">$${cat.spent.toFixed(0)}</div>
                        <div class="bar-label">${cat.name}</div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    renderSpendingBreakdown();
}

function renderSpendingBreakdown() {
    const container = document.getElementById('spending-breakdown');
    if (!container || financeData.categories.length === 0) return;
    
    const totalSpent = financeData.categories.reduce((sum, c) => sum + c.spent, 0);
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    
    container.innerHTML = financeData.categories.map((cat, idx) => {
        const percent = totalSpent > 0 ? ((cat.spent / totalSpent) * 100).toFixed(1) : 0;
        return `
            <div class="breakdown-item" style="border-left-color: ${colors[idx % colors.length]}">
                <span class="breakdown-name">${cat.name}</span>
                <span>
                    <span class="breakdown-value">$${cat.spent.toFixed(2)}</span>
                    <span class="breakdown-percent">${percent}%</span>
                </span>
            </div>
        `;
    }).join('');
}

// Habits Charts
function renderHabitsChart() {
    const container = document.getElementById('habits-chart');
    if (!container) return;
    
    if (habitData.habits.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: #999;">No habits data yet</div>';
        return;
    }
    
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date(Date.now() - i * 86400000);
        const dateStr = date.toDateString();
        const count = habitData.habits.reduce((sum, habit) => {
            return sum + habit.completedDates.filter(d => new Date(d).toDateString() === dateStr).length;
        }, 0);
        last7Days.push({ 
            date: dateStr, 
            value: count,
            label: date.toLocaleDateString('en', { weekday: 'short' }),
            raw: count + ' habits'
        });
    }
    
    if (chartViews.habits === 'line') {
        renderLineChart(container, last7Days, { 
            color: '#667eea', 
            label: 'Completions' 
        });
    } else {
        const maxCount = Math.max(...last7Days.map(d => d.value), 1);
        container.innerHTML = `
            <div class="chart-toggle">
                <button class="toggle-btn" onclick="toggleChartView('habits', 'bar')">📊 Bar</button>
                <button class="toggle-btn active" onclick="toggleChartView('habits', 'line')">📈 Line</button>
            </div>
            <div class="bar-chart">
                ${last7Days.map(day => {
                    const height = (day.value / maxCount) * 100;
                    return `
                        <div class="bar" style="height: ${Math.max(height, 5)}%">
                            <div class="bar-value">${day.value}</div>
                            <div class="bar-label">${day.label}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    // Add toggle buttons
    const toggleHtml = `
        <div class="chart-toggle">
            <button class="toggle-btn ${chartViews.habits === 'bar' ? 'active' : ''}" onclick="toggleChartView('habits', 'bar')">📊 Bar</button>
            <button class="toggle-btn ${chartViews.habits === 'line' ? 'active' : ''}" onclick="toggleChartView('habits', 'line')">📈 Line</button>
        </div>
    `;
    container.insertAdjacentHTML('afterbegin', toggleHtml);
    
    updateHabitsStats();
}

function updateHabitsStats() {
    const today = new Date().toDateString();
    const completedToday = habitData.habits.reduce((sum, h) => {
        return sum + (h.completedDates.some(d => new Date(d).toDateString() === today) ? 1 : 0);
    }, 0);
    
    const weekAgo = Date.now() - 7 * 86400000;
    const completedWeek = habitData.habits.reduce((sum, h) => {
        return sum + h.completedDates.filter(d => new Date(d) > weekAgo).length;
    }, 0);
    
    const bestStreak = Math.max(...habitData.habits.map(h => h.streak), 0);
    
    document.getElementById('completion-today').textContent = completedToday;
    document.getElementById('completion-week').textContent = completedWeek;
    document.getElementById('best-streak').textContent = bestStreak;
}

// Mood Charts
function renderMoodChart() {
    const container = document.getElementById('mood-chart');
    if (!container) return;
    
    if (moodData.entries.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: #999;">No mood data yet</div>';
        return;
    }
    
    const moodCounts = {};
    moodData.entries.forEach(entry => {
        moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });
    
    const moodColors = {
        amazing: '#48bb78', happy: '#4facfe', okay: '#fbbf24',
        sad: '#667eea', anxious: '#ed8936', angry: '#f56565'
    };
    
    const total = moodData.entries.length;
    container.innerHTML = `
        <div class="pie-chart">
            <div class="pie-legend">
                ${Object.entries(moodCounts).map(([mood, count]) => `
                    <div class="legend-item">
                        <div class="legend-color" style="background: ${moodColors[mood]}"></div>
                        <span class="legend-label">${mood.charAt(0).toUpperCase() + mood.slice(1)}</span>
                        <span class="legend-value">${count} (${((count/total)*100).toFixed(0)}%)</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    renderMoodInsights();
}

function renderMoodInsights() {
    const container = document.getElementById('mood-insights');
    if (!container || moodData.entries.length === 0) return;
    
    const recentMoods = moodData.entries.slice(0, 7);
    const positiveMoods = recentMoods.filter(e => ['amazing', 'happy'].includes(e.mood)).length;
    const negativeMoods = recentMoods.filter(e => ['sad', 'anxious', 'angry'].includes(e.mood)).length;
    
    const insights = [];
    if (positiveMoods > negativeMoods) {
        insights.push({ icon: '😊', title: 'Positive Trend', text: `${positiveMoods} out of last ${recentMoods.length} entries were positive moods!` });
    } else if (negativeMoods > positiveMoods) {
        insights.push({ icon: '💙', title: 'Self-Care Reminder', text: 'Consider activities that boost your mood: exercise, nature, friends, hobbies.' });
    }
    
    const mostCommon = Object.entries(
        moodData.entries.reduce((acc, e) => ({ ...acc, [e.mood]: (acc[e.mood] || 0) + 1 }), {})
    ).sort((a, b) => b[1] - a[1])[0];
    
    if (mostCommon) {
        insights.push({ icon: '📊', title: 'Most Common Mood', text: `Your most frequent mood is "${mostCommon[0]}" (${mostCommon[1]} times)` });
    }
    
    container.innerHTML = insights.map(insight => `
        <div class="insight-item">
            <div class="insight-title">${insight.icon} ${insight.title}</div>
            <div class="insight-text">${insight.text}</div>
        </div>
    `).join('');
}

// Fitness Charts
function renderFitnessChart() {
    const container = document.getElementById('fitness-chart');
    if (!container) return;
    
    if (fitnessData.workouts.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: #999;">No workout data yet</div>';
        return;
    }
    
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date(Date.now() - i * 86400000);
        const dateStr = date.toDateString();
        const minutes = fitnessData.workouts
            .filter(w => new Date(w.date).toDateString() === dateStr)
            .reduce((sum, w) => sum + w.duration, 0);
        last7Days.push({ 
            value: minutes, 
            label: date.toLocaleDateString('en', { weekday: 'short' }),
            raw: minutes + ' min'
        });
    }
    
    const toggleHtml = `
        <div class="chart-toggle">
            <button class="toggle-btn ${chartViews.fitness === 'bar' ? 'active' : ''}" onclick="toggleChartView('fitness', 'bar')">📊 Bar</button>
            <button class="toggle-btn ${chartViews.fitness === 'line' ? 'active' : ''}" onclick="toggleChartView('fitness', 'line')">📈 Line</button>
        </div>
    `;
    
    if (chartViews.fitness === 'line') {
        container.innerHTML = toggleHtml;
        const chartDiv = document.createElement('div');
        container.appendChild(chartDiv);
        renderLineChart(chartDiv, last7Days, { 
            color: '#48bb78', 
            label: 'Minutes' 
        });
    } else {
        const maxMinutes = Math.max(...last7Days.map(d => d.value), 1);
        container.innerHTML = toggleHtml + `
            <div class="bar-chart">
                ${last7Days.map(day => {
                    const height = (day.value / maxMinutes) * 100;
                    return `
                        <div class="bar" style="height: ${Math.max(height, 5)}%; background: linear-gradient(135deg, #48bb78, #38a169)">
                            <div class="bar-value">${day.value}m</div>
                            <div class="bar-label">${day.label}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    renderWorkoutBreakdown();
}

function renderWorkoutBreakdown() {
    const container = document.getElementById('workout-breakdown');
    if (!container || fitnessData.workouts.length === 0) return;
    
    const typeCounts = {};
    fitnessData.workouts.forEach(w => {
        typeCounts[w.type] = (typeCounts[w.type] || 0) + 1;
    });
    
    const colors = ['#48bb78', '#4facfe', '#f093fb', '#fbbf24', '#667eea', '#f56565'];
    container.innerHTML = Object.entries(typeCounts).map(([type, count], idx) => `
        <div class="breakdown-item" style="border-left-color: ${colors[idx % colors.length]}">
            <span class="breakdown-name">${type.charAt(0).toUpperCase() + type.slice(1)}</span>
            <span class="breakdown-value">${count} workouts</span>
        </div>
    `).join('');
}

// Productivity Charts
function renderProductivityChart() {
    const container = document.getElementById('productivity-chart');
    if (!container) return;
    
    if (productivityData.tasks.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: #999;">No tasks data yet</div>';
        return;
    }
    
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date(Date.now() - i * 86400000);
        const dateStr = date.toDateString();
        const completed = productivityData.tasks.filter(t => 
            t.completed && t.completedAt && new Date(t.completedAt).toDateString() === dateStr
        ).length;
        last7Days.push({ 
            value: completed, 
            label: date.toLocaleDateString('en', { weekday: 'short' }),
            raw: completed + ' tasks'
        });
    }
    
    const toggleHtml = `
        <div class="chart-toggle">
            <button class="toggle-btn ${chartViews.productivity === 'bar' ? 'active' : ''}" onclick="toggleChartView('productivity', 'bar')">📊 Bar</button>
            <button class="toggle-btn ${chartViews.productivity === 'line' ? 'active' : ''}" onclick="toggleChartView('productivity', 'line')">📈 Line</button>
        </div>
    `;
    
    if (chartViews.productivity === 'line') {
        container.innerHTML = toggleHtml;
        const chartDiv = document.createElement('div');
        container.appendChild(chartDiv);
        renderLineChart(chartDiv, last7Days, { 
            color: '#764ba2', 
            label: 'Tasks' 
        });
    } else {
        const maxCompleted = Math.max(...last7Days.map(d => d.value), 1);
        container.innerHTML = toggleHtml + `
            <div class="bar-chart">
                ${last7Days.map(day => {
                    const height = (day.value / maxCompleted) * 100;
                    return `
                        <div class="bar" style="height: ${Math.max(height, 5)}%; background: linear-gradient(135deg, #667eea, #764ba2)">
                            <div class="bar-value">${day.value}</div>
                            <div class="bar-label">${day.label}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    updateProductivityStats();
}

// Toggle between chart views
function toggleChartView(module, view) {
    chartViews[module] = view;
    if (module === 'habits') renderHabitsChart();
    else if (module === 'fitness') renderFitnessChart();
    else if (module === 'productivity') renderProductivityChart();
    else if (module === 'finance') renderSpendingChart();
}

function updateProductivityStats() {
    const total = productivityData.tasks.length;
    const today = new Date().toDateString();
    const completedToday = productivityData.tasks.filter(t => 
        t.completed && t.completedAt && new Date(t.completedAt).toDateString() === today
    ).length;
    
    const completedTasks = productivityData.tasks.filter(t => t.completed && t.completedAt);
    let avgTime = '-';
    if (completedTasks.length > 0) {
        const totalTime = completedTasks.reduce((sum, t) => {
            return sum + (new Date(t.completedAt) - new Date(t.createdAt));
        }, 0);
        const avgMs = totalTime / completedTasks.length;
        const days = Math.floor(avgMs / 86400000);
        avgTime = days > 0 ? `${days}d` : '<1d';
    }
    
    document.getElementById('tasks-total').textContent = total;
    document.getElementById('tasks-today-complete').textContent = completedToday;
    document.getElementById('avg-completion-time').textContent = avgTime;
}
