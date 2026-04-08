# 🤖 Akash AI Chatbot — Powered by Groq (100% FREE)

---

## 📁 Files
```
akash-groq/
├── server.js        ← Backend — keeps your API key safe
├── package.json
└── public/
    ├── index.html
    ├── style.css
    └── app.js
```

---

## 🚀 Setup — 3 Simple Steps

### Step 1 — Get your FREE Groq API Key
1. Go to 👉 https://console.groq.com
2. Sign up (it's free, no credit card needed)
3. Click **API Keys** → **Create API Key**
4. Copy the key (starts with `gsk_...`)

### Step 2 — Add your key to the project
Open `server.js` and replace line 5:
```js
const GROQ_API_KEY = 'YOUR_GROQ_API_KEY_HERE';
```
with your key:
```js
const GROQ_API_KEY = 'gsk_xxxxxxxxxxxxxxxxxxxxxxxx';
```

### Step 3 — Run it
You need Node.js installed → https://nodejs.org (download LTS version)

Then open a terminal inside the `akash-groq` folder and run:
```bash
node server.js
```

You'll see:
```
✅  Akash AI (Groq) is running!
👉  Open: http://localhost:3000
```

Open your browser → **http://localhost:3000** 🎉

---

## 💡 Notes
- Groq is completely free with generous limits
- Uses Llama 3 (8B) model — fast and capable
- API key stays safe on your computer inside server.js
- Chat history resets on page refresh
