const feed  = document.getElementById('feed');
const inp   = document.getElementById('inp');
const btn   = document.getElementById('sendBtn');
const cc    = document.getElementById('charCount');
let history = [];
let busy    = false;

inp.addEventListener('input', () => {
  cc.textContent = inp.value.length > 0 ? `${inp.value.length} chars` : '';
});

function grow(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 130) + 'px';
}

function onKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
}

function useSug(el) {
  inp.value = el.textContent;
  grow(inp);
  send();
}

function clearWelcome() {
  const w = document.getElementById('welcome');
  if (w) {
    w.style.transition = 'opacity 0.3s ease';
    w.style.opacity = '0';
    setTimeout(() => w.remove(), 300);
  }
}

function addRow(role, text) {
  clearWelcome();
  const row    = document.createElement('div');
  row.className = `row ${role}`;

  const ava    = document.createElement('div');
  ava.className = 'ava';
  ava.textContent = role === 'bot' ? 'IC' : '😊';

  const wrap   = document.createElement('div');
  wrap.className = 'bubble-wrap';

  const sender = document.createElement('div');
  sender.className = 'sender';
  sender.textContent = role === 'bot' ? 'InternChatbot' : 'You';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  wrap.appendChild(sender);
  wrap.appendChild(bubble);
  row.appendChild(ava);
  row.appendChild(wrap);
  feed.appendChild(row);
  feed.scrollTop = feed.scrollHeight;
}

function showTyping() {
  clearWelcome();
  const row    = document.createElement('div');
  row.className = 'row bot';
  row.id        = 'typingRow';

  const ava    = document.createElement('div');
  ava.className = 'ava';
  ava.textContent = 'IC';

  const wrap   = document.createElement('div');
  wrap.className = 'bubble-wrap';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.innerHTML = '<div class="typing"><span></span><span></span><span></span></div>';

  wrap.appendChild(bubble);
  row.appendChild(ava);
  row.appendChild(wrap);
  feed.appendChild(row);
  feed.scrollTop = feed.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typingRow');
  if (t) t.remove();
}

async function send() {
  const msg = inp.value.trim();
  if (!msg || busy) return;

  addRow('user', msg);
  history.push({ role: 'user', content: msg });
  inp.value = ''; inp.style.height = 'auto'; cc.textContent = '';
  busy = true; btn.disabled = true;
  showTyping();

  try {
    const res  = await fetch('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history })
    });
    const data = await res.json();
    removeTyping();

    if (data.error) {
      addRow('bot', `⚠️ ${data.error}`);
    } else {
      history.push({ role: 'assistant', content: data.reply });
      addRow('bot', data.reply);
    }
  } catch {
    removeTyping();
    addRow('bot', "Can't reach the server 😬 Make sure node server.js is running!");
  }

  busy = false; btn.disabled = false; inp.focus();
}
