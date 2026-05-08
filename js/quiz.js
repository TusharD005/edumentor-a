// EduMentor AI — Quiz Logic
let quizState = { questions: [], current: 0, score: 0, answers: [], topic: '', difficulty: 'medium', count: 5, subject: '' };

function initQuiz() {
  document.getElementById('quizSetup').style.display = 'block';
  document.getElementById('quizPlay').style.display = 'none';
  document.getElementById('quizResults').style.display = 'none';
  loadQuizHistory();
  // Default difficulty
  selectDifficulty('medium');
}

function selectDifficulty(level) {
  quizState.difficulty = level;
  document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.toggle('active', b.dataset.level === level));
}

async function startQuiz() {
  const topic = document.getElementById('quizTopic').value.trim();
  const subject = document.getElementById('quizSubject').value;
  const count = parseInt(document.getElementById('quizCount').value) || 5;

  if (!topic) { showToast('Please enter a topic', 'error'); return; }

  quizState = { questions: [], current: 0, score: 0, answers: [], topic, difficulty: quizState.difficulty, count, subject };

  // Show loading
  const btn = document.getElementById('startQuizBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner" style="width:18px;height:18px;border-width:2px"></span> Generating...';

  try {
    const prompt = `Generate ${count} multiple choice questions about "${topic}" at ${quizState.difficulty} difficulty level. Subject: ${subject || 'General'}.`;
    const response = await GeminiAPI.call(prompt, GeminiAPI.PROMPTS.quiz);

    // Parse JSON from response
    let json = response;
    const match = response.match(/\{[\s\S]*\}/);
    if (match) json = match[0];
    const data = JSON.parse(json);

    if (!data.questions || !data.questions.length) throw new Error('No questions generated');

    quizState.questions = data.questions;
    document.getElementById('quizSetup').style.display = 'none';
    document.getElementById('quizPlay').style.display = 'block';
    renderQuestion();
  } catch (err) {
    showToast('Failed to generate quiz: ' + err.message, 'error');
  }

  btn.disabled = false;
  btn.innerHTML = '🚀 Generate Quiz';
}

function renderQuestion() {
  const q = quizState.questions[quizState.current];
  if (!q) return;

  const total = quizState.questions.length;
  const progress = ((quizState.current) / total) * 100;

  document.getElementById('quizProgressFill').style.width = progress + '%';
  document.getElementById('quizInfo').innerHTML = `
    <span>Question ${quizState.current + 1} of ${total}</span>
    <span>Score: ${quizState.score}/${quizState.current}</span>
  `;

  const letters = ['A', 'B', 'C', 'D'];
  document.getElementById('quizCard').innerHTML = `
    <div class="quiz-question-number">Question ${quizState.current + 1}</div>
    <h3 class="quiz-question">${q.question}</h3>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <div class="quiz-option" data-index="${i}" onclick="selectAnswer(${i})">
          <span class="quiz-option-letter">${letters[i]}</span>
          <span>${opt.replace(/^[A-D]\)\s*/, '')}</span>
        </div>
      `).join('')}
    </div>
    <div id="quizExplanation"></div>
    <div class="quiz-actions">
      <button class="btn btn-primary" id="nextBtn" style="display:none" onclick="nextQuestion()">
        ${quizState.current < total - 1 ? 'Next Question →' : 'See Results 🎉'}
      </button>
    </div>
  `;
}

function selectAnswer(index) {
  if (quizState.answers[quizState.current] !== undefined) return; // Already answered

  quizState.answers[quizState.current] = index;
  const q = quizState.questions[quizState.current];
  const correct = q.correct;
  const isCorrect = index === correct;

  if (isCorrect) quizState.score++;

  // Style options
  document.querySelectorAll('.quiz-option').forEach((opt, i) => {
    opt.style.pointerEvents = 'none';
    if (i === correct) opt.classList.add('correct');
    if (i === index && !isCorrect) opt.classList.add('wrong');
  });

  // Show explanation
  if (q.explanation) {
    document.getElementById('quizExplanation').innerHTML = `
      <div class="quiz-explanation">
        <strong>${isCorrect ? '✅ Correct!' : '❌ Incorrect.'}</strong> ${q.explanation}
      </div>`;
  }

  document.getElementById('nextBtn').style.display = 'inline-flex';
}

function nextQuestion() {
  quizState.current++;
  if (quizState.current >= quizState.questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  document.getElementById('quizPlay').style.display = 'none';
  document.getElementById('quizResults').style.display = 'block';

  const total = quizState.questions.length;
  const score = quizState.score;
  const pct = Math.round((score / total) * 100);

  let emoji = '😊', msg = 'Good effort!';
  if (pct === 100) { emoji = '🏆'; msg = 'Perfect score! Outstanding!'; }
  else if (pct >= 80) { emoji = '🌟'; msg = 'Excellent work!'; }
  else if (pct >= 60) { emoji = '👍'; msg = 'Good job, keep practicing!'; }
  else if (pct >= 40) { emoji = '💪'; msg = 'Keep learning, you\'ll get there!'; }
  else { emoji = '📚'; msg = 'Time to review this topic!'; }

  document.getElementById('quizResultsContent').innerHTML = `
    <div class="results-score-circle">
      <div class="results-score-value">${pct}%</div>
      <div class="results-score-label">${score}/${total} correct</div>
    </div>
    <h2 class="results-title">${emoji} ${msg}</h2>
    <p class="results-subtitle">Topic: ${quizState.topic} | Difficulty: ${quizState.difficulty}</p>
    <div class="results-stats">
      <div class="results-stat">
        <div class="results-stat-value" style="color:var(--success-500)">${score}</div>
        <div class="results-stat-label">Correct</div>
      </div>
      <div class="results-stat">
        <div class="results-stat-value" style="color:var(--error-500)">${total - score}</div>
        <div class="results-stat-label">Wrong</div>
      </div>
      <div class="results-stat">
        <div class="results-stat-value">${quizState.difficulty}</div>
        <div class="results-stat-label">Difficulty</div>
      </div>
    </div>
    <div class="results-actions">
      <button class="btn btn-secondary" onclick="initQuiz()">← New Quiz</button>
      <button class="btn btn-primary" onclick="retryQuiz()">🔄 Retry Same Topic</button>
    </div>
  `;

  // Save result
  const result = {
    id: 'quiz_' + Date.now(), topic: quizState.topic, subject: quizState.subject,
    difficulty: quizState.difficulty, score, total, percentage: pct,
    date: new Date().toISOString()
  };
  EduStorage.saveQuiz(result);
  EduStorage.updateProgress({
    totalQuizzes: 1, totalCorrect: score, totalQuestions: total,
    subjectScores: { [quizState.subject || 'general']: pct }
  });

  if (pct === 100) {
    const p = EduStorage.getProgress();
    if (!p.achievements.includes('perfect')) {
      p.achievements.push('perfect');
      EduStorage.set(EduStorage.KEYS.PROGRESS, p);
    }
  }

  // Confetti for good scores
  if (pct >= 70) launchConfetti();
  loadQuizHistory();
}

function retryQuiz() {
  document.getElementById('quizTopic').value = quizState.topic;
  document.getElementById('quizResults').style.display = 'none';
  startQuiz();
}

function loadQuizHistory() {
  const container = document.getElementById('quizHistory');
  const quizzes = EduStorage.getQuizzes().slice(0, 5);
  if (!quizzes.length) { container.innerHTML = '<p style="color:var(--text-tertiary);font-size:var(--text-sm);text-align:center;padding:var(--space-4)">No quiz history yet.</p>'; return; }
  container.innerHTML = quizzes.map(q => {
    const color = q.percentage >= 70 ? 'var(--success-500)' : q.percentage >= 40 ? 'var(--warning-500)' : 'var(--error-500)';
    return `
    <div class="quiz-history-item">
      <div class="quiz-history-info">
        <span class="quiz-history-topic">${q.topic}</span>
        <span class="quiz-history-meta">${q.difficulty} · ${formatDate(q.date)}</span>
      </div>
      <span class="quiz-history-score" style="color:${color}">${q.score}/${q.total}</span>
    </div>`;
  }).join('');
}

function launchConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);
  const colors = ['#3b82f6', '#8b5cf6', '#22c55e', '#f97316', '#ec4899', '#facc15'];
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
    piece.style.animationDelay = Math.random() * 1.5 + 's';
    piece.style.width = (Math.random() * 8 + 6) + 'px';
    piece.style.height = (Math.random() * 8 + 6) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    container.appendChild(piece);
  }
  setTimeout(() => container.remove(), 5000);
}

document.addEventListener('DOMContentLoaded', initQuiz);
