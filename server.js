require('dotenv').config();
const http = require('http');
const fs   = require('fs');
const path = require('path');

const GROQ_API_KEY = process.env.GROQ_API_KEY;

const PORT = 3000;

const MIME = {
  '.html': 'text/html',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.json': 'application/json',
};

const server = http.createServer(async (req, res) => {

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  if (req.method === 'POST' && req.url === '/chat') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const { messages } = JSON.parse(body);

        const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${GROQ_API_KEY}`
          },
          body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',   
            max_tokens: 1024,
            temperature: 0.7,
            messages: [
              {
                role: 'system',
                content: `You are InternChatbot — a friendly, chill AI assistant built for interns and beginners learning tech, coding, and AI. Your name is "InternChatbot".
You speak simply and clearly — like a helpful senior friend, not a textbook.
Break down complex topics easily. Be encouraging and supportive.
If someone shares code, help them fix or improve it. Keep replies concise unless detail is needed.
Be real, warm, and never make anyone feel dumb for asking basic questions.`
              },
              ...messages
            ]
          })
        });

        const data = await groqRes.json();

        if (!groqRes.ok) {
          console.error('Groq error:', data);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: data.error?.message || 'Groq API error' }));
          return;
        }

        const reply = data.choices?.[0]?.message?.content || "Hmm, blanked out for a sec 😅 Try again?";
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ reply }));

      } catch (err) {
        console.error('Server error:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Internal server error' }));
      }
    });
    return;
  }

  let filePath = req.url === '/' ? '/index.html' : req.url;
  filePath = path.join(__dirname, 'public', filePath);

  const ext = path.extname(filePath);
  const contentType = MIME[ext] || 'text/plain';

  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log('\n✅  InternChatbot is running!');
  console.log(`👉  Open: http://localhost:${PORT}\n`);
});
