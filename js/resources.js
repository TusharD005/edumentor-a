// EduMentor AI — Resources Logic
let currentResources = [];
let activeFilter = 'all';

function initResources() {
  loadBookmarks();
}

async function searchResources() {
  const topic = document.getElementById('resourceTopic').value.trim();
  if (!topic) { showToast('Please enter a topic to search', 'error'); return; }

  const grid = document.getElementById('resourceGrid');
  grid.innerHTML = '<div class="resource-loading"><div class="spinner" style="width:40px;height:40px;border-width:4px"></div><p style="color:var(--text-secondary)">AI is finding the best resources for you...</p></div>';

  try {
    const prompt = `Find learning resources about "${topic}". Include a mix of videos, articles, exercises, and courses.`;
    const response = await GeminiAPI.call(prompt, GeminiAPI.PROMPTS.resources);

    let json = response;
    const match = response.match(/\{[\s\S]*\}/);
    if (match) json = match[0];
    const data = JSON.parse(json);

    if (!data.resources || !data.resources.length) throw new Error('No resources found');

    currentResources = data.resources.map((r, i) => ({ ...r, id: 'res_' + Date.now() + '_' + i }));
    renderResources();
  } catch (err) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-state-icon">😕</div><div class="empty-state-title">Couldn't find resources</div><div class="empty-state-text">${err.message}</div></div>`;
  }
}

function renderResources() {
  const grid = document.getElementById('resourceGrid');
  let filtered = currentResources;
  if (activeFilter !== 'all') {
    filtered = currentResources.filter(r => r.type === activeFilter);
  }

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-title">No resources found</div><div class="empty-state-text">Try a different filter or search term.</div></div>';
    return;
  }

  grid.innerHTML = filtered.map((r, i) => {
    const bookmarked = EduStorage.isBookmarked(r.id);
    const typeIcons = { video: '🎬', article: '📄', exercise: '✏️', course: '🎓' };
    return `
    <div class="resource-card" style="animation-delay:${i * 0.1}s">
      <div class="resource-card-header">
        <span class="resource-type-badge ${r.type}">${typeIcons[r.type] || '📚'} ${r.type}</span>
        <button class="bookmark-btn ${bookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark('${r.id}')" title="Bookmark">
          ${bookmarked ? '🔖' : '🏷️'}
        </button>
      </div>
      <h3 class="resource-title">${r.title}</h3>
      <p class="resource-desc">${r.description}</p>
      <div class="resource-footer">
        <span class="resource-provider">📍 ${r.provider || 'Web'}</span>
        <span class="resource-difficulty ${r.difficulty}">${r.difficulty}</span>
      </div>
      ${r.url ? `<a href="${r.url}" target="_blank" class="resource-link" style="margin-top:var(--space-3)">Visit Resource →</a>` : ''}
    </div>`;
  }).join('');
}

function setFilter(type) {
  activeFilter = type;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p.dataset.type === type));
  renderResources();
}

function toggleBookmark(id) {
  const resource = currentResources.find(r => r.id === id) || EduStorage.getBookmarks().find(b => b.id === id);
  if (!resource) return;
  const added = EduStorage.toggleBookmark(resource);
  showToast(added ? 'Resource bookmarked!' : 'Bookmark removed', added ? 'success' : 'info');
  renderResources();
  loadBookmarks();
}

function loadBookmarks() {
  const container = document.getElementById('bookmarksList');
  const bookmarks = EduStorage.getBookmarks();
  if (!bookmarks.length) {
    container.innerHTML = '<p style="color:var(--text-tertiary);font-size:var(--text-sm);text-align:center;padding:var(--space-8)">No bookmarks yet. Search for resources and save them!</p>';
    return;
  }
  container.innerHTML = bookmarks.map(r => `
    <div class="resource-card" style="animation:none;opacity:1">
      <div class="resource-card-header">
        <span class="resource-type-badge ${r.type}">${r.type}</span>
        <button class="bookmark-btn bookmarked" onclick="toggleBookmark('${r.id}')">🔖</button>
      </div>
      <h3 class="resource-title">${r.title}</h3>
      <p class="resource-desc">${r.description}</p>
      ${r.url ? `<a href="${r.url}" target="_blank" class="resource-link">Visit Resource →</a>` : ''}
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', initResources);
