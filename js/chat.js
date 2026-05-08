// EduMentor AI — Chat Logic
let currentChat = null;
let isGenerating = false;

const SUBJECTS = [
  { id: 'math', name: 'Mathematics', icon: '🔢' },
  { id: 'science', name: 'Science', icon: '🔬' },
  { id: 'english', name: 'English', icon: '📖' },
  { id: 'history', name: 'History', icon: '🏛️' },
  { id: 'cs', name: 'Computer Science', icon: '💻' },
  { id: 'physics', name: 'Physics', icon: '⚡' },
  { id: 'chemistry', name: 'Chemistry', icon: '🧪' },
  { id: 'biology', name: 'Biology', icon: '🧬' },
  { id: 'general', name: 'General', icon: '📚' }
];

const SUGGESTIONS = {
  math: ['Explain quadratic equations', 'How do derivatives work?', 'What is the Pythagorean theorem?'],
  science: ['How does photosynthesis work?', 'Explain Newton\'s laws', 'What are atoms made of?'],
  english: ['Explain types of sentences', 'What are literary devices?', 'How to write an essay?'],
  history: ['Causes of World War II', 'What was the Renaissance?', 'Explain the French Revolution'],
  cs: ['What is an algorithm?', 'Explain OOP concepts', 'How does the internet work?'],
  physics: ['What is quantum mechanics?', 'Explain electromagnetic waves', 'How does gravity work?'],
  chemistry: ['What is the periodic table?', 'Explain chemical bonding', 'What are acids and bases?'],
  biology: ['How does DNA replication work?', 'Explain evolution', 'What is cellular respiration?'],
  general: ['Help me study effectively', 'Explain critical thinking', 'How does AI work?']
};

function initChat() {
  renderSidebar();
  renderSubjects();

  const chatInput = document.getElementById('chatInput');
  chatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });
  chatInput.addEventListener('input', () => {
    chatInput.style.height = 'auto';
    chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
  });
}

function renderSidebar() {
  const list = document.getElementById('chatList');
  const chats = EduStorage.getChats();
  if (!chats.length) {
    list.innerHTML = '<div style="padding:var(--space-4);text-align:center;color:var(--text-tertiary);font-size:var(--text-sm)">No chats yet.<br>Start a new conversation!</div>';
    return;
  }
  list.innerHTML = chats.map(c => `
    <div class="chat-history-item ${currentChat && currentChat.id === c.id ? 'active' : ''}" onclick="loadChat('${c.id}')">
      <span class="chat-history-icon">${SUBJECTS.find(s => s.id === c.subject)?.icon || '💬'}</span>
      <span class="chat-history-text">${c.title || 'New Chat'}</span>
      <button class="delete-btn" onclick="event.stopPropagation();deleteChat('${c.id}')" title="Delete">🗑️</button>
    </div>
  `).join('');
}

function renderSubjects() {
  const container = document.getElementById('subjectSelector');
  container.innerHTML = SUBJECTS.map(s => `
    <button class="subject-btn" data-subject="${s.id}" onclick="selectSubject('${s.id}')">${s.icon} ${s.name}</button>
  `).join('');
}

function selectSubject(subjectId) {
  document.querySelectorAll('.subject-btn').forEach(b => b.classList.toggle('active', b.dataset.subject === subjectId));
  updateSuggestions(subjectId);
}

function updateSuggestions(subjectId) {
  const container = document.getElementById('suggestions');
  const suggestions = SUGGESTIONS[subjectId] || SUGGESTIONS.general;
  container.innerHTML = suggestions.map(s => `
    <button class="suggestion-chip" onclick="useSuggestion(this.textContent)">${s}</button>
  `).join('');
}

function useSuggestion(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
}

function newChat() {
  const activeSubject = document.querySelector('.subject-btn.active');
  const subject = activeSubject ? activeSubject.dataset.subject : 'general';
  currentChat = EduStorage.createChat(subject);
  EduStorage.saveChat(currentChat);
  renderSidebar();
  renderMessages();
  document.getElementById('chatInput').focus();
  // Close mobile sidebar
  document.querySelector('.chat-sidebar')?.classList.remove('open');
}

function loadChat(id) {
  const chats = EduStorage.getChats();
  currentChat = chats.find(c => c.id === id);
  if (currentChat) {
    renderSidebar();
    renderMessages();
    selectSubject(currentChat.subject);
  }
  document.querySelector('.chat-sidebar')?.classList.remove('open');
}

function deleteChat(id) {
  EduStorage.deleteChat(id);
  if (currentChat && currentChat.id === id) { currentChat = null; renderMessages(); }
  renderSidebar();
  showToast('Chat deleted', 'info');
}

function renderMessages() {
  const container = document.getElementById('chatMessages');
  if (!currentChat || !currentChat.messages.length) {
    container.innerHTML = `
      <div class="chat-welcome">
        <div class="chat-welcome-icon">🤖</div>
        <h2 class="chat-welcome-title">Hello! I'm your AI Tutor</h2>
        <p class="chat-welcome-text">Ask me anything about any subject. I'll explain concepts clearly, help you study, and make learning fun!</p>
      </div>`;
    return;
  }
  container.innerHTML = currentChat.messages.map(m => `
    <div class="message ${m.role}">
      <div class="message-avatar">${m.role === 'ai' ? '🤖' : '👤'}</div>
      <div class="message-bubble">${m.role === 'ai' ? renderMarkdown(m.content) : escapeHtml(m.content)}</div>
    </div>
  `).join('');
  container.scrollTop = container.scrollHeight;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text || isGenerating) return;

  if (!currentChat) newChat();

  // Add user message
  currentChat.messages.push({ role: 'user', content: text });
  if (currentChat.messages.length === 1) {
    currentChat.title = text.substring(0, 50) + (text.length > 50 ? '...' : '');
  }
  EduStorage.saveChat(currentChat);
  renderMessages();
  renderSidebar();
  input.value = '';
  input.style.height = 'auto';

  // Show typing
  isGenerating = true;
  document.getElementById('sendBtn').disabled = true;
  showTyping();

  try {
    const history = currentChat.messages.slice(0, -1).map(m => ({ role: m.role === 'user' ? 'user' : 'model', content: m.content }));
    const subjectName = SUBJECTS.find(s => s.id === currentChat.subject)?.name || 'General';
    const systemPrompt = GeminiAPI.PROMPTS.tutor + `\n\nCurrent subject: ${subjectName}. Tailor your responses accordingly.`;
    const response = await GeminiAPI.call(text, systemPrompt, history);

    currentChat.messages.push({ role: 'ai', content: response });
    EduStorage.saveChat(currentChat);
    EduStorage.updateProgress({ totalChats: currentChat.messages.filter(m => m.role === 'user').length === 1 ? 1 : 0 });
  } catch (err) {
    currentChat.messages.push({ role: 'ai', content: `❌ Error: ${err.message}\n\nPlease check your API key in settings (⚙️).` });
    EduStorage.saveChat(currentChat);
  }

  hideTyping();
  isGenerating = false;
  document.getElementById('sendBtn').disabled = false;
  renderMessages();
}

function showTyping() {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.id = 'typingIndicator';
  div.className = 'typing-indicator';
  div.innerHTML = '<div class="message-avatar" style="width:36px;height:36px;border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;background:var(--gradient-primary);color:white">🤖</div><div class="typing-dots"><span></span><span></span><span></span></div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function hideTyping() {
  document.getElementById('typingIndicator')?.remove();
}

function toggleSidebar() {
  document.querySelector('.chat-sidebar')?.classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', initChat);
