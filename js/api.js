// EduMentor AI — Gemini API Integration
const GeminiAPI = {
  BASE_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',

  async call(prompt, systemPrompt = '', history = []) {
    const apiKey = EduStorage.getApiKey();
    if (!apiKey) { showApiKeyModal(); throw new Error('API key not set'); }

    const contents = [];
    if (history.length) {
      history.forEach(m => {
        contents.push({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content }] });
      });
    }
    contents.push({ role: 'user', parts: [{ text: prompt }] });

    const body = { contents };
    if (systemPrompt) {
      body.systemInstruction = { parts: [{ text: systemPrompt }] };
    }
    body.generationConfig = { temperature: 0.7, topP: 0.9, topK: 40, maxOutputTokens: 2048 };

    const res = await fetch(`${this.BASE_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const msg = err?.error?.message || `API Error ${res.status}`;
      if (res.status === 429) throw new Error('Rate limited. Please wait a moment and try again.');
      if (res.status === 400 && msg.includes('API key')) throw new Error('Invalid API key. Please check your settings.');
      throw new Error(msg);
    }

    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
  },

  PROMPTS: {
    tutor: `You are EduMentor AI, a friendly and knowledgeable educational tutor. Your role:
- Explain concepts clearly with examples and analogies
- Break down complex topics into simple steps
- Use encouraging language and celebrate student progress
- Format responses with headers, bullet points, and code blocks when helpful
- If a student seems confused, try a different approach
- Always be patient, supportive, and educational
- Keep responses focused and concise (under 300 words unless detailed explanation needed)
- Use emojis sparingly to make learning fun 📚`,

    quiz: `You are a quiz generator. Generate exactly the requested number of multiple choice questions.
IMPORTANT: Respond ONLY with valid JSON, no markdown, no explanation.
Format: {"questions":[{"question":"...","options":["A) ...","B) ...","C) ...","D) ..."],"correct":0,"explanation":"..."}]}
- correct is the 0-based index of the right answer
- Make questions educational and clear
- Vary difficulty based on the level requested
- Include brief explanations for each answer`,

    resources: `You are an educational resource recommender. Based on the topic, suggest 6 learning resources.
IMPORTANT: Respond ONLY with valid JSON, no markdown.
Format: {"resources":[{"title":"...","description":"...","type":"video|article|exercise|course","difficulty":"beginner|intermediate|advanced","url":"...","provider":"..."}]}
- Suggest real, well-known educational platforms (Khan Academy, Coursera, MIT OCW, YouTube channels, etc.)
- Mix different resource types
- Include brief helpful descriptions
- Provide real URLs when possible`
  }
};

// Simple markdown-to-HTML converter
function renderMarkdown(text) {
  if (!text) return '';
  let html = text
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    .replace(/^# (.+)$/gm, '<h2>$1</h2>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/\n/g, '<br>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
  if (!html.startsWith('<')) html = '<p>' + html + '</p>';
  return html;
}
