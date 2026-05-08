// EduMentor AI — Progress Logic
function initProgress() {
  renderOverviewCards();
  renderScoreChart();
  renderSubjectBars();
  renderStreakCalendar();
  renderAchievements();
}

function renderOverviewCards() {
  const stats = EduStorage.getStats();
  document.getElementById('progChats').textContent = stats.totalChats;
  document.getElementById('progQuizzes').textContent = stats.totalQuizzes;
  document.getElementById('progAccuracy').textContent = stats.accuracy + '%';
  document.getElementById('progStreak').textContent = stats.streak;
}

function renderScoreChart() {
  const quizzes = EduStorage.getQuizzes().slice(0, 10).reverse();
  const ctx = document.getElementById('scoreChart');
  if (!ctx) return;

  if (!quizzes.length) {
    ctx.parentElement.innerHTML = '<div class="empty-state" style="padding:var(--space-8)"><div class="empty-state-icon">📊</div><div class="empty-state-title">No quiz data yet</div><div class="empty-state-text">Take some quizzes to see your score trends!</div></div>';
    return;
  }

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: quizzes.map((q, i) => q.topic.substring(0, 12) || `Quiz ${i + 1}`),
      datasets: [{
        label: 'Score %',
        data: quizzes.map(q => q.percentage),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(17,24,39,0.9)',
          titleColor: '#f1f5f9',
          bodyColor: '#94a3b8',
          borderColor: '#1e293b',
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12
        }
      },
      scales: {
        y: { min: 0, max: 100, ticks: { color: '#64748b', callback: v => v + '%' }, grid: { color: 'rgba(100,116,139,0.1)' } },
        x: { ticks: { color: '#64748b', maxRotation: 45 }, grid: { display: false } }
      }
    }
  });
}

function renderSubjectBars() {
  const progress = EduStorage.getProgress();
  const scores = progress.subjectScores || {};
  const container = document.getElementById('subjectBars');

  const subjects = Object.entries(scores);
  if (!subjects.length) {
    container.innerHTML = '<div class="empty-state" style="padding:var(--space-8)"><div class="empty-state-icon">📚</div><div class="empty-state-title">No subject data yet</div><div class="empty-state-text">Take quizzes in different subjects to see your performance!</div></div>';
    return;
  }

  const colors = ['blue', 'purple', 'green', 'orange', 'pink', 'cyan'];
  container.innerHTML = subjects.map(([name, score], i) => `
    <div class="subject-bar">
      <span class="subject-name">${name.charAt(0).toUpperCase() + name.slice(1)}</span>
      <div class="bar-wrapper">
        <div class="bar-fill ${colors[i % colors.length]}" style="width:${score}%"></div>
      </div>
      <span class="subject-score">${score}%</span>
    </div>
  `).join('');
}

function renderStreakCalendar() {
  const container = document.getElementById('streakCalendar');
  const activity = EduStorage.getProgress().dailyActivity || {};
  const today = new Date();
  const days = [];

  // Generate last 28 days
  for (let i = 27; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const isActive = !!activity[key];
    const isToday = i === 0;
    days.push(`<div class="streak-day ${isActive ? 'active' : 'inactive'} ${isToday ? 'today' : ''}" title="${key}">${d.getDate()}</div>`);
  }

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:var(--space-2);font-size:var(--text-xs);color:var(--text-tertiary)">
      <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
    </div>
    <div class="streak-calendar">${days.join('')}</div>
    <div style="margin-top:var(--space-3);font-size:var(--text-sm);color:var(--text-secondary);text-align:center">
      🔥 Current streak: <strong>${EduStorage.getStreak()} days</strong>
    </div>
  `;
}

function renderAchievements() {
  const progress = EduStorage.getProgress();
  const allAchievements = [
    { id: 'first_chat', name: 'First Steps', desc: 'Had your first AI chat', icon: '💬' },
    { id: 'quiz_5', name: 'Quiz Whiz', desc: 'Completed 5 quizzes', icon: '🧠' },
    { id: 'perfect', name: 'Perfectionist', desc: 'Got 100% on a quiz', icon: '🌟' },
    { id: 'streak_3', name: 'On Fire', desc: '3-day learning streak', icon: '🔥' },
    { id: 'chat_10', name: 'Curious Mind', desc: '10 AI chat sessions', icon: '🔍' },
    { id: 'quiz_master', name: 'Quiz Master', desc: 'Completed 20 quizzes', icon: '🏆' }
  ];

  const container = document.getElementById('achievementsGrid');
  container.innerHTML = allAchievements.map(a => {
    const unlocked = progress.achievements.includes(a.id);
    return `
      <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
        <div class="achievement-icon">${a.icon}</div>
        <div class="achievement-name">${a.name}</div>
        <div class="achievement-desc">${a.desc}</div>
        <div class="achievement-status ${unlocked ? 'unlocked' : 'locked'}">${unlocked ? '✅ Unlocked' : '🔒 Locked'}</div>
      </div>
    `;
  }).join('');
}

function exportData() {
  const data = EduStorage.exportData();
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'edumentor_data.json'; a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported!', 'success');
}

function clearAllData() {
  if (!confirm('Are you sure? This will delete all your chat history, quiz results, and progress.')) return;
  Object.values(EduStorage.KEYS).forEach(k => localStorage.removeItem(k));
  showToast('All data cleared', 'info');
  setTimeout(() => location.reload(), 500);
}

document.addEventListener('DOMContentLoaded', initProgress);
