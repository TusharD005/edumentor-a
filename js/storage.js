// EduMentor AI — Storage Layer
const EduStorage = {
  KEYS: {
    USER: 'edumentor_user',
    CHATS: 'edumentor_chats',
    QUIZZES: 'edumentor_quizzes',
    BOOKMARKS: 'edumentor_bookmarks',
    PROGRESS: 'edumentor_progress',
    THEME: 'edumentor_theme',
    API_KEY: 'edumentor_apikey',
    ONBOARDED: 'edumentor_onboarded'
  },

  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch { return null; }
  },

  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  },

  remove(key) { localStorage.removeItem(key); },

  // User Profile
  getUser() {
    return this.get(this.KEYS.USER) || { name: 'Student', joinDate: new Date().toISOString(), streak: 0, lastActive: null };
  },
  setUser(data) { this.set(this.KEYS.USER, data); },
  updateUser(updates) { this.setUser({ ...this.getUser(), ...updates }); },

  // Chat History
  getChats() { return this.get(this.KEYS.CHATS) || []; },
  saveChat(chat) {
    const chats = this.getChats();
    const idx = chats.findIndex(c => c.id === chat.id);
    if (idx >= 0) chats[idx] = chat; else chats.unshift(chat);
    this.set(this.KEYS.CHATS, chats);
  },
  deleteChat(id) {
    this.set(this.KEYS.CHATS, this.getChats().filter(c => c.id !== id));
  },
  createChat(subject) {
    return { id: 'chat_' + Date.now(), subject, messages: [], createdAt: new Date().toISOString(), title: 'New Chat' };
  },

  // Quiz Results
  getQuizzes() { return this.get(this.KEYS.QUIZZES) || []; },
  saveQuiz(quiz) {
    const quizzes = this.getQuizzes();
    quizzes.unshift(quiz);
    this.set(this.KEYS.QUIZZES, quizzes);
  },

  // Bookmarks
  getBookmarks() { return this.get(this.KEYS.BOOKMARKS) || []; },
  toggleBookmark(resource) {
    let bookmarks = this.getBookmarks();
    const idx = bookmarks.findIndex(b => b.id === resource.id);
    if (idx >= 0) bookmarks.splice(idx, 1); else bookmarks.unshift(resource);
    this.set(this.KEYS.BOOKMARKS, bookmarks);
    return idx < 0;
  },
  isBookmarked(id) { return this.getBookmarks().some(b => b.id === id); },

  // Progress
  getProgress() {
    return this.get(this.KEYS.PROGRESS) || { totalChats: 0, totalQuizzes: 0, totalCorrect: 0, totalQuestions: 0, subjectScores: {}, dailyActivity: {}, achievements: [] };
  },
  updateProgress(updates) {
    const p = this.getProgress();
    Object.keys(updates).forEach(k => {
      if (typeof p[k] === 'number') p[k] += updates[k];
      else if (typeof p[k] === 'object' && !Array.isArray(p[k])) Object.assign(p[k], updates[k]);
    });
    const today = new Date().toISOString().split('T')[0];
    p.dailyActivity[today] = (p.dailyActivity[today] || 0) + 1;
    this.set(this.KEYS.PROGRESS, p);
    this.checkAchievements(p);
  },
  checkAchievements(p) {
    const defs = [
      { id: 'first_chat', name: 'First Steps', desc: 'Had your first AI chat', icon: '💬', check: () => p.totalChats >= 1 },
      { id: 'quiz_5', name: 'Quiz Whiz', desc: 'Completed 5 quizzes', icon: '🧠', check: () => p.totalQuizzes >= 5 },
      { id: 'perfect', name: 'Perfectionist', desc: 'Got 100% on a quiz', icon: '🌟', check: () => p.achievements.includes('perfect') },
      { id: 'streak_3', name: 'On Fire', desc: '3-day learning streak', icon: '🔥', check: () => this.getStreak() >= 3 },
      { id: 'chat_10', name: 'Curious Mind', desc: '10 AI chat sessions', icon: '🔍', check: () => p.totalChats >= 10 },
      { id: 'quiz_master', name: 'Quiz Master', desc: 'Completed 20 quizzes', icon: '🏆', check: () => p.totalQuizzes >= 20 }
    ];
    defs.forEach(a => { if (a.check() && !p.achievements.includes(a.id)) p.achievements.push(a.id); });
    this.set(this.KEYS.PROGRESS, p);
    return defs;
  },
  getStreak() {
    const activity = this.getProgress().dailyActivity;
    const dates = Object.keys(activity).sort().reverse();
    if (!dates.length) return 0;
    let streak = 0, d = new Date();
    for (let i = 0; i < 365; i++) {
      const key = d.toISOString().split('T')[0];
      if (activity[key]) streak++; else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  },

  // API Key
  DEFAULT_API_KEY: 'AIzaSyA2t39lFQ3pOHj2azl8Su0xwycK4HmN7LA',
  getApiKey() { return localStorage.getItem(this.KEYS.API_KEY) || this.DEFAULT_API_KEY; },
  setApiKey(key) { localStorage.setItem(this.KEYS.API_KEY, key); },

  // Theme
  getTheme() { return localStorage.getItem(this.KEYS.THEME) || 'dark'; },
  setTheme(t) { localStorage.setItem(this.KEYS.THEME, t); },

  // Stats
  getStats() {
    const p = this.getProgress();
    return {
      totalChats: p.totalChats,
      totalQuizzes: p.totalQuizzes,
      accuracy: p.totalQuestions > 0 ? Math.round((p.totalCorrect / p.totalQuestions) * 100) : 0,
      streak: this.getStreak(),
      achievements: p.achievements.length
    };
  },

  exportData() {
    const data = {};
    Object.values(this.KEYS).forEach(k => { data[k] = localStorage.getItem(k); });
    return JSON.stringify(data, null, 2);
  },

  importData(json) {
    try {
      const data = JSON.parse(json);
      Object.entries(data).forEach(([k, v]) => { if (v) localStorage.setItem(k, v); });
      return true;
    } catch { return false; }
  }
};
