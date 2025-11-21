# 🚀 QUICK START - GET RUNNING IN 5 MINUTES

## ⚡ Fast Track Setup

### 1️⃣ Get Your API Key (2 minutes)

1. Go to: **https://console.anthropic.com/**
2. Sign up or log in
3. Go to **API Keys** section
4. Click **"Create Key"**
5. Copy your key (starts with `sk-ant-...`)

---

### 2️⃣ Install & Run Backend (2 minutes)

Open terminal and run:

```bash
# Navigate to backend folder
cd pod-digitizer/backend

# Install dependencies
pip install flask flask-cors anthropic python-dotenv

# Set your API key (replace with your actual key)
export ANTHROPIC_API_KEY="sk-ant-your-key-here"

# Start the server
python app.py
```

**✅ You should see:**
```
🚀 POD Digitizer Backend Starting...
📍 API running on http://localhost:5000
```

**Keep this terminal open!**

---

### 3️⃣ Open Frontend (1 minute)

In a new terminal or file explorer:

```bash
# Navigate to frontend folder
cd pod-digitizer/frontend

# Open in browser
open index.html
```

**OR** just double-click `index.html`

---

## 🎮 Test It Now!

1. **Drag and drop** any image of a delivery receipt
2. Click **"Analyze with AI"**
3. Watch the magic happen! ✨

---

## 🆘 Troubleshooting

### "pip: command not found"
Install Python from: https://www.python.org/downloads/

### "Failed to connect to backend"
Make sure the backend terminal is still running and shows `http://localhost:5000`

### "API Error"
- Check your API key is correct
- Make sure you have credits in your Anthropic account

---

## 📞 Still Stuck?

Check the full **README.md** for detailed instructions!

---

**That's it! You're ready to digitize PODs with AI! 🎉**
