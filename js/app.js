// EduMentor AI — Global App Utilities
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initScrollEffects();
  setActiveNav();
});

// Theme
function initTheme() {
  const theme = EduStorage.getTheme();
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcon(theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  EduStorage.setTheme(next);
  updateThemeIcon(next);
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Navbar
function initNavbar() {
  const hamburger = document.querySelector('.nav-hamburger');
  const links = document.querySelector('.nav-links');
  if (hamburger && links) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      links.classList.toggle('open');
    });
    links.querySelectorAll('.nav-link').forEach(l => {
      l.addEventListener('click', () => { hamburger.classList.remove('active'); links.classList.remove('open'); });
    });
  }
}

function initScrollEffects() {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }
}

function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(l => {
    const href = l.getAttribute('href');
    l.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
  });
}

// Toast Notifications
function showToast(message, type = 'info', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) { container = document.createElement('div'); container.className = 'toast-container'; document.body.appendChild(container); }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.animation = 'toastSlideIn 0.3s ease reverse'; setTimeout(() => toast.remove(), 300); }, duration);
}

// API Key Modal
function showApiKeyModal() {
  if (document.querySelector('.modal-overlay')) return;
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal">
      <h3 class="modal-title">🔑 Enter API Key</h3>
      <p class="modal-text">To use AI features, you need a free Google Gemini API key.<br><br>
      Get one at: <a href="https://aistudio.google.com/apikey" target="_blank" style="color:var(--primary-500)">aistudio.google.com/apikey</a></p>
      <input type="password" class="input" id="apiKeyInput" placeholder="Paste your API key here..." value="${EduStorage.getApiKey()}" style="margin-bottom:var(--space-4)">
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
        <button class="btn btn-primary" onclick="saveApiKey()">Save Key</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  document.getElementById('apiKeyInput').focus();
}

function saveApiKey() {
  const input = document.getElementById('apiKeyInput');
  const key = input.value.trim();
  if (!key) { showToast('Please enter an API key', 'error'); return; }
  EduStorage.setApiKey(key);
  document.querySelector('.modal-overlay')?.remove();
  showToast('API key saved!', 'success');
}

// Utility
function generateId() { return Date.now().toString(36) + Math.random().toString(36).substr(2, 5); }
function formatDate(d) { return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
function timeAgo(d) {
  const s = Math.floor((Date.now() - new Date(d)) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return Math.floor(s / 60) + 'm ago';
  if (s < 86400) return Math.floor(s / 3600) + 'h ago';
  return Math.floor(s / 86400) + 'd ago';
}

// Navbar HTML generator
function getNavHTML(activePage) {
  return `
  <nav class="navbar">
    <a href="index.html" class="nav-brand">
      <div class="brand-icon">🎓</div>
      <span>EduMentor AI</span>
    </a>
    <div class="nav-links">
      <a href="dashboard.html" class="nav-link">📊 Dashboard</a>
      <a href="chat.html" class="nav-link">🤖 AI Tutor</a>
      <a href="quiz.html" class="nav-link">📝 Quizzes</a>
      <a href="resources.html" class="nav-link">📚 Resources</a>
      <a href="progress.html" class="nav-link">📈 Progress</a>
    </div>
    <div class="nav-actions">
      <button class="theme-toggle" id="themeToggle" onclick="toggleTheme()" title="Toggle theme">🌙</button>
      <button class="btn btn-ghost" onclick="showApiKeyModal()" title="API Settings">⚙️</button>
      <div class="nav-hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </div>
    </div>
  </nav>`;
}
