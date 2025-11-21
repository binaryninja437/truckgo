# 🚚 Instant POD Digitizer - AI Vision POC

**Transform paper delivery receipts into digital data in seconds using AI**

---

## 🎯 What This POC Does

This Proof of Concept demonstrates the core AI capability of the POD Digitizer:

1. **Upload** a photo of a Proof of Delivery (POD) document
2. **AI Analyzes** the image using Claude Vision API
3. **Extracts** structured data:
   - LR Number
   - Delivery Date
   - Customer Name
   - Signature/Stamp verification
   - Damage notes
   - Goods description & quantity
4. **Displays** results side-by-side with original image

---

## 🛠️ Tech Stack

- **Frontend:** React (vanilla, no build needed)
- **Backend:** Python + Flask
- **AI Engine:** Claude Sonnet 4 (Anthropic API)
- **Styling:** Tailwind CSS

---

## 📦 Prerequisites

1. **Python 3.8+** installed
2. **Anthropic API Key** (get from: https://console.anthropic.com/)

---

## 🚀 Quick Start (5 minutes)

### Step 1: Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Step 2: Set Your API Key

**Option A: Environment Variable (Recommended)**
```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

**Option B: Create .env file**
```bash
# Create .env file in backend folder
echo "ANTHROPIC_API_KEY=your-api-key-here" > .env
```

### Step 3: Start the Backend

```bash
python app.py
```

You should see:
```
🚀 POD Digitizer Backend Starting...
📍 API running on http://localhost:5000
```

### Step 4: Open the Frontend

Simply open `frontend/index.html` in your browser:

```bash
cd ../frontend
open index.html  # macOS
# OR
start index.html  # Windows
# OR just double-click the file
```

---

## 🎮 How to Use

1. **Drag & drop** or **click to select** a POD image
2. Click **"Analyze with AI"** button
3. Wait 3-5 seconds for AI processing
4. See extracted data alongside original image
5. Review and approve/reject

---

## 📸 Sample POD Images to Test

You can test with:
- Scanned delivery receipts
- Photos of paper PODs
- Lorry receipts with stamps
- Handwritten delivery notes

**Note:** The AI works best with:
- Clear, well-lit photos
- Minimal blur
- Full document visible

---

## 🔧 Troubleshooting

### Backend won't start
- Check Python version: `python --version` (need 3.8+)
- Install dependencies: `pip install -r requirements.txt`

### "Failed to connect to backend"
- Make sure backend is running on `http://localhost:5000`
- Check for CORS errors in browser console

### API Key issues
- Verify key is set: `echo $ANTHROPIC_API_KEY`
- Get a key from: https://console.anthropic.com/

### AI returns "Could not parse structured data"
- This is rare but can happen with very unclear images
- Try a clearer photo or different document

---

## 📁 Project Structure

```
pod-digitizer/
├── backend/
│   ├── app.py              # Flask API + AI processing
│   └── requirements.txt    # Python dependencies
├── frontend/
│   └── index.html         # React UI (self-contained)
└── README.md              # This file
```

---

## 🎯 Next Steps (After POC)

Once this POC proves the AI works, we'll build:

1. **Mobile App** for drivers (Flutter/React Native)
2. **Admin Dashboard** for trip management
3. **Database** to store all PODs and trips
4. **Accounting Integration** (Tally/QuickBooks)
5. **Real-time sync** and notifications

---

## 💡 Tips for Best Results

- Use **high-resolution** photos (phone camera works great)
- Ensure **good lighting** (avoid shadows)
- Capture the **entire document**
- Keep camera **steady** (no blur)

---

## 🐛 Known Limitations (POC)

- No data persistence (refresh = data lost)
- No user authentication
- No trip/LR validation
- Single image at a time
- No offline mode

These will all be added in the full app!

---

## 📞 Need Help?

If you encounter issues:
1. Check backend console for error messages
2. Check browser console (F12) for frontend errors
3. Verify API key is valid and has credits

---

## 🎉 Success!

If you see extracted data matching your POD image, **congratulations!** 
You've just proven that AI can digitize messy delivery documents in seconds.

This is the foundation of the entire POD Digitizer system!

---

**Built with ❤️ for logistics teams who deserve better tools**
