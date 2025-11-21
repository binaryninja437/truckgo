# 🚀 POD DIGITIZER BACKEND - COMPLETE INSTALLATION GUIDE

**Step-by-step instructions to install and run the POD Digitizer MVP Backend System**

---

## 📋 TABLE OF CONTENTS

1. [What You're Installing](#what-youre-installing)
2. [System Requirements](#system-requirements)
3. [Install Prerequisites](#step-1-install-prerequisites)
4. [Get API Key](#step-2-get-your-api-key)
5. [Setup Project Files](#step-3-setup-project-files)
6. [Create Database](#step-4-create-database)
7. [Configure Environment](#step-5-configure-environment-variables)
8. [Install Dependencies](#step-6-install-dependencies)
9. [Initialize Database](#step-7-initialize-database)
10. [Start Server](#step-8-start-the-server)
11. [Test Installation](#step-9-test-the-installation)
12. [Troubleshooting](#troubleshooting)
13. [Next Steps](#whats-next)

---

## 📦 WHAT YOU'RE INSTALLING

This backend system includes:

- ✅ **REST API** (Node.js + Express)
- ✅ **PostgreSQL Database** with Prisma ORM
- ✅ **AI Integration** (Google Gemini Vision for POD analysis)
- ✅ **Authentication System** (JWT-based)
- ✅ **6 API Modules:**
  - Auth (login, register)
  - Trips (create, assign, track)
  - PODs (upload, AI analysis, approve/reject)
  - Customers (manage customer database)
  - Users (manage drivers and admins)
  - Analytics (dashboard statistics)

---

## ⚙️ SYSTEM REQUIREMENTS

- **Operating System:** Windows 10+, macOS 10.15+, or Linux (Ubuntu 20.04+)
- **RAM:** 4GB minimum (8GB recommended)
- **Storage:** 2GB free space
- **Internet Connection:** Required for installation and AI API calls
- **Time Required:** 30-45 minutes

---

## 📥 STEP 1: INSTALL PREREQUISITES

### 1.1. Install Node.js (v18 or higher)

Node.js is the JavaScript runtime that powers the backend server.

#### **Windows:**

1. Go to: **https://nodejs.org/**
2. Download the **LTS version** (Long Term Support)
3. Run the installer (`.msi` file)
4. Follow installation wizard:
   - Click "Next"
   - Accept license agreement
   - Keep default installation path
   - Keep all default features selected
   - Click "Install"
5. Restart your computer after installation
6. Verify installation:
   ```cmd
   node --version
   npm --version
   ```
   You should see version numbers like `v18.x.x` or higher

#### **macOS:**

```bash
# Using Homebrew (recommended)
brew install node

# Verify installation
node --version    # Should show v18.x.x or higher
npm --version     # Should show 9.x.x or higher
```

If you don't have Homebrew, install it first:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Or download installer from: https://nodejs.org/

#### **Linux (Ubuntu/Debian):**

```bash
# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

✅ **Checkpoint:** Run `node --version` and confirm you see v18.x.x or higher

---

### 1.2. Install PostgreSQL (v14 or higher)

PostgreSQL is the database system that stores all your data.

#### **Windows:**

1. Go to: **https://www.postgresql.org/download/windows/**
2. Click on "Download the installer"
3. Download the latest version (14.x or 15.x)
4. Run the installer (`.exe` file)
5. **IMPORTANT STEPS during installation:**
   - **Password:** Set a password for the `postgres` user
     - Example: `postgres123` (remember this!)
     - Write it down - you'll need it later
   - **Port:** Keep default `5432`
   - **Locale:** Keep default
   - **Components:** Install all (PostgreSQL Server, pgAdmin 4, Stack Builder, Command Line Tools)
6. Finish installation
7. Verify installation:
   ```cmd
   psql --version
   ```

#### **macOS:**

```bash
# Using Homebrew
brew install postgresql@14

# Start PostgreSQL service
brew services start postgresql@14

# Verify installation
psql --version
```

#### **Linux (Ubuntu/Debian):**

```bash
# Update package list
sudo apt update

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Verify installation
psql --version
```

✅ **Checkpoint:** Run `psql --version` and confirm PostgreSQL is installed

---

## 🔑 STEP 2: GET YOUR API KEY

### Get Google Gemini API Key

The Gemini API key enables AI-powered analysis of POD documents.

**Steps:**

1. Open your web browser
2. Go to: **https://aistudio.google.com/app/apikey**
3. **Sign in** with your Google account
4. Click the **"Create API Key"** button
5. Click **"Create API key in new project"**
6. **COPY** the API key that appears
   - It starts with `AIza...`
   - Example: `AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
7. **SAVE IT SOMEWHERE SAFE** - paste it in a text file or notepad
   - You'll need this in Step 5

**Free Tier Limits:**
- 1,500 requests per day
- More than enough for testing and initial deployment

✅ **Checkpoint:** You have copied and saved your Gemini API key

---

## 📁 STEP 3: SETUP PROJECT FILES

### 3.1. Extract Project Files

1. **Locate** your downloaded file: `pod-digitizer-mvp.zip` (or the folder)
2. **Extract** the contents to a location you can easily access
   - Example: `C:\Projects\` (Windows)
   - Example: `~/Documents/` (macOS/Linux)
3. After extraction, you should see this folder structure:
   ```
   pod-digitizer-mvp/
   └── backend/
       ├── prisma/
       │   └── schema.prisma
       ├── src/
       │   ├── routes/
       │   │   ├── auth.routes.js
       │   │   ├── trip.routes.js
       │   │   ├── pod.routes.js
       │   │   ├── customer.routes.js
       │   │   ├── user.routes.js
       │   │   └── analytics.routes.js
       │   ├── middleware/
       │   │   └── auth.middleware.js
       │   ├── server.js
       │   └── seed.js
       ├── package.json
       ├── .env.example
       ├── SETUP.md
       └── GEMINI_SETUP.md
   ```

### 3.2. Open Terminal in Backend Folder

You need to navigate to the `backend` folder in your terminal.

#### **Windows:**

**Method 1 - Using File Explorer:**
1. Open the `backend` folder in File Explorer
2. Click in the address bar (where it shows the path)
3. Type `cmd` and press Enter
4. A Command Prompt window opens in that folder

**Method 2 - Using Command Prompt:**
```cmd
cd C:\path\to\pod-digitizer-mvp\backend
```

#### **macOS/Linux:**

```bash
cd /path/to/pod-digitizer-mvp/backend

# Example:
cd ~/Documents/pod-digitizer-mvp/backend
```

### 3.3. Verify You're in the Right Folder

Run this command:

**Windows:**
```cmd
dir
```

**macOS/Linux:**
```bash
ls
```

You should see files like: `package.json`, `.env.example`, `prisma/`, `src/`

✅ **Checkpoint:** You're in the `backend` folder and can see `package.json`

---

## 🗄️ STEP 4: CREATE DATABASE

### 4.1. Create PostgreSQL Database

#### **Method 1: Using Command Line (All Platforms)**

**macOS/Linux:**
```bash
# Create database
createdb pod_digitizer

# Verify it was created
psql -l | grep pod_digitizer
```

**Windows/All Platforms - Using psql:**
```bash
# Connect to PostgreSQL
psql -U postgres

# You'll be prompted for the password you set during installation
# After entering password, you'll see: postgres=#

# Create database
CREATE DATABASE pod_digitizer;

# Verify it was created
\l

# Exit psql
\q
```

#### **Method 2: Using pgAdmin (Windows - Graphical Interface)**

1. Open **pgAdmin 4** (installed with PostgreSQL)
2. Connect to PostgreSQL server
   - Enter your password when prompted
3. In the left sidebar, expand **Servers** → **PostgreSQL 14**
4. Right-click on **Databases**
5. Select **Create** → **Database...**
6. In the dialog:
   - **Database name:** `pod_digitizer`
   - Leave other settings as default
7. Click **Save**

✅ **Checkpoint:** Database `pod_digitizer` is created successfully

---

### 4.2. Prepare Database Connection String

You need to create a connection string in this format:

```
postgresql://USERNAME:PASSWORD@localhost:5432/pod_digitizer
```

**Fill in these values:**
- **USERNAME:** Usually `postgres` (default)
- **PASSWORD:** The password you set during PostgreSQL installation

**Examples:**

If your password is `postgres123`:
```
postgresql://postgres:postgres123@localhost:5432/pod_digitizer
```

If your password is `mySecurePass`:
```
postgresql://postgres:mySecurePass@localhost:5432/pod_digitizer
```

**⚠️ IMPORTANT:** 
- Write down your complete connection string
- You'll need it in the next step
- If your password contains special characters like `@` or `#`, you may need to URL-encode them

✅ **Checkpoint:** You have your database connection string ready

---

## ⚙️ STEP 5: CONFIGURE ENVIRONMENT VARIABLES

### 5.1. Create .env File

In your terminal (make sure you're in the `backend` folder):

#### **macOS/Linux:**
```bash
cp .env.example .env
```

#### **Windows (Command Prompt):**
```cmd
copy .env.example .env
```

#### **Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

This creates a new file called `.env` from the template.

---

### 5.2. Edit the .env File

Open the `.env` file in a text editor:

#### **Windows:**
```cmd
notepad .env
```

#### **macOS:**
```bash
open -e .env
```

#### **Linux:**
```bash
nano .env
# or
gedit .env
```

---

### 5.3. Fill in All Configuration Values

You'll see a template like this. Replace the placeholder values with your actual values:

```env
# ===== DATABASE =====
# Replace with your actual database URL from Step 4.2
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/pod_digitizer?schema=public"

# ===== SERVER =====
PORT=5000
NODE_ENV=development

# ===== JWT AUTHENTICATION =====
# Generate a random 32+ character secret key
JWT_SECRET="your-super-secret-jwt-key-min-32-characters"
JWT_EXPIRES_IN="7d"

# ===== GOOGLE GEMINI AI =====
# Paste your Gemini API key from Step 2
GEMINI_API_KEY="AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"

# ===== FILE UPLOAD =====
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE=10485760

# ===== FRONTEND =====
FRONTEND_URL="http://localhost:5173"
```

---

### 5.4. How to Fill Each Field

#### **DATABASE_URL**
Paste your connection string from Step 4.2

Example:
```env
DATABASE_URL="postgresql://postgres:postgres123@localhost:5432/pod_digitizer?schema=public"
```

#### **JWT_SECRET**
This is a secret key for authentication. Generate a random 32+ character string.

**Option 1 - Using Online Generator:**
1. Go to: https://generate-random.org/api-key-generator
2. Set length: 32 characters
3. Click "Generate"
4. Copy the generated key

**Option 2 - Using Command (macOS/Linux):**
```bash
openssl rand -base64 32
```

**Option 3 - Using PowerShell (Windows):**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

**Option 4 - Create Your Own:**
Just type a random string of letters, numbers, and symbols (min 32 characters)

Example:
```env
JWT_SECRET="kJ8x2mP9vN4qR7sT1wY5zC3eF6gH8jK0mNpQrStUvWxYz"
```

#### **GEMINI_API_KEY**
Paste the API key you got from Step 2

Example:
```env
GEMINI_API_KEY="AIzaSyDabcdefghijklmnopqrstuvwxyz12345"
```

#### **Other Fields**
Leave these as they are (default values work fine for development)

---

### 5.5. Complete Example

Here's what your filled `.env` file should look like:

```env
DATABASE_URL="postgresql://postgres:postgres123@localhost:5432/pod_digitizer?schema=public"
PORT=5000
NODE_ENV=development
JWT_SECRET="kJ8x2mP9vN4qR7sT1wY5zC3eF6gH8jK0mNpQrStUvWxYz"
JWT_EXPIRES_IN="7d"
GEMINI_API_KEY="AIzaSyDabcdefghijklmnopqrstuvwxyz12345"
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE=10485760
FRONTEND_URL="http://localhost:5173"
```

**Save and close** the file.

✅ **Checkpoint:** Your `.env` file has all required values filled in correctly

---

## 📥 STEP 6: INSTALL DEPENDENCIES

This step downloads all the required packages (libraries) for the backend.

In your terminal (inside the `backend` folder), run:

```bash
npm install
```

**What happens:**
- npm (Node Package Manager) downloads ~200 packages
- Creates a `node_modules` folder
- Creates a `package-lock.json` file
- Takes 2-5 minutes depending on your internet speed

**Expected output (at the end):**
```
added 234 packages, and audited 235 packages in 2m

50 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

**You might see some warnings** - that's normal. Ignore warnings about deprecated packages.

### If You See Errors:

Try these commands:
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

Still having issues? Try:
```bash
# Delete existing files
rm -rf node_modules package-lock.json  # macOS/Linux
rmdir /s /q node_modules & del package-lock.json  # Windows

# Install again
npm install
```

✅ **Checkpoint:** You see "added X packages" and no errors

---

## 🗄️ STEP 7: INITIALIZE DATABASE

This step creates all database tables and loads sample data.

### 7.1. Generate Prisma Client

```bash
npm run prisma:generate
```

**What it does:**
- Generates the database client code
- Creates Prisma Client in `node_modules/@prisma/client`

**Expected output:**
```
✔ Generated Prisma Client (5.7.0) to ./node_modules/@prisma/client in 89ms
```

---

### 7.2. Run Database Migrations

```bash
npm run prisma:migrate
```

**What it does:**
- Reads the database schema from `prisma/schema.prisma`
- Creates all tables in PostgreSQL:
  - `users` (admins, drivers, managers)
  - `customers` (delivery recipients)
  - `trips` (shipments)
  - `pods` (proof of delivery records)
  - `audit_logs` (system logs)

**You'll be prompted:**
```
? Enter a name for the new migration: › 
```

**Type:** `init` and press **Enter**

**Expected output:**
```
Applying migration `init`

The following migration(s) have been created and applied from new schema changes:

migrations/
  └─ 20241121100000_init/
    └─ migration.sql

Your database is now in sync with your schema.

✔ Generated Prisma Client (5.7.0) to ./node_modules/@prisma/client in 64ms
```

---

### 7.3. Seed Sample Data

```bash
npm run seed
```

**What it does:**
- Creates test user accounts (admin + 2 drivers)
- Creates 3 sample customers
- Creates 3 sample trips
- Allows you to test the system immediately

**Expected output:**
```
🌱 Seeding database...

Creating users...
✅ Users created

Creating customers...
✅ Customers created

Creating sample trips...
✅ Trips created

============================================================
🎉 Database seeded successfully!

📋 Test Accounts Created:

   🔐 Admin Account:
      Email: admin@poddigitizer.com
      Password: admin123

   🚚 Driver Account 1:
      Email: raju@poddigitizer.com
      Password: driver123

   🚚 Driver Account 2:
      Email: vijay@poddigitizer.com
      Password: driver123

📦 Sample Data Created:
   - 3 Users (1 Admin, 2 Drivers)
   - 3 Customers (ABC Corp, XYZ Industries, Tech Solutions)
   - 3 Sample Trips

🚀 You can now log in to the system!
============================================================
```

**📝 SAVE THESE CREDENTIALS!** You'll use them for testing.

✅ **Checkpoint:** Database tables created and sample data loaded successfully

---

## 🚀 STEP 8: START THE SERVER

Now it's time to start your backend server!

```bash
npm run dev
```

**Expected output:**
```

🚀 ================================================
🚚 POD Digitizer MVP Backend
================================================
📍 Server running on: http://localhost:5000
🌍 Environment: development
🔗 API Base: http://localhost:5000/api
💚 Health: http://localhost:5000/api/health
================================================

📋 Available Endpoints:
   POST   /api/auth/login
   POST   /api/auth/register
   GET    /api/trips
   POST   /api/trips
   POST   /api/pods/upload
   PATCH  /api/pods/:id/approve
   GET    /api/analytics/dashboard

```

**🎉 YOUR SERVER IS NOW RUNNING!**

### Important Notes:

⚠️ **Keep this terminal window OPEN**
- If you close it, the server stops
- This terminal shows all server logs and requests

⚠️ **To stop the server:**
- Press `Ctrl + C` in the terminal

⚠️ **To restart the server:**
- Press `Ctrl + C` to stop
- Run `npm run dev` again to start

✅ **Checkpoint:** Server is running at `http://localhost:5000` without errors

---

## ✅ STEP 9: TEST THE INSTALLATION

Let's verify everything is working correctly.

### 9.1. Test Health Endpoint (Browser)

1. **Open your web browser** (Chrome, Firefox, Safari, etc.)
2. **Go to:** `http://localhost:5000/api/health`
3. **You should see:**

```json
{
  "status": "healthy",
  "message": "POD Digitizer API is running",
  "timestamp": "2024-11-21T10:30:00.000Z",
  "environment": "development"
}
```

✅ **If you see this JSON response - your server is running correctly!**

---

### 9.2. Test Login API (Terminal)

**Open a NEW terminal window** (keep the server running in the first one)

Navigate to the backend folder again:
```bash
cd /path/to/pod-digitizer-mvp/backend
```

#### **Test on macOS/Linux:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@poddigitizer.com","password":"admin123"}'
```

#### **Test on Windows (PowerShell):**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"email":"admin@poddigitizer.com","password":"admin123"}'
```

#### **Test on Windows (Command Prompt):**
Windows CMD doesn't have curl by default. Use PowerShell instead or install Postman (see next section).

---

### 9.3. Expected Login Response

You should see a JSON response like this:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "admin@poddigitizer.com",
      "name": "Admin User",
      "role": "ADMIN",
      "phone": "+91-9876543210",
      "isActive": true,
      "createdAt": "2024-11-21T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI1NTBlODQwMC1lMjliLTQxZDQtYTcxNi00NDY2NTU0NDAwMDAiLCJlbWFpbCI6ImFkbWluQHBvZGRpZ2l0aXplci5jb20iLCJyb2xlIjoiQURNSU4iLCJpYXQiOjE3MDA1NjIwMDAsImV4cCI6MTcwMTE2NjgwMH0.abcdefghijklmnopqrstuvwxyz123456"
  }
}
```

✅ **If you see this response with a token - INSTALLATION IS COMPLETE! 🎉**

---

### 9.4. Install Postman (Recommended for Testing)

For easier API testing, download Postman:

1. Go to: **https://www.postman.com/downloads/**
2. Download for your operating system
3. Install and open Postman
4. **Test Login:**
   - Create a new request
   - Method: `POST`
   - URL: `http://localhost:5000/api/auth/login`
   - Go to "Body" tab
   - Select "raw" and "JSON"
   - Paste:
     ```json
     {
       "email": "admin@poddigitizer.com",
       "password": "admin123"
     }
     ```
   - Click **"Send"**
   - You should get the success response!

✅ **Checkpoint:** Login API returns a success response with token

---

## 🔧 TROUBLESHOOTING

### ❌ Problem: "Command not found: node" or "npm"

**Cause:** Node.js is not installed or not in system PATH

**Solution:**
1. Reinstall Node.js from https://nodejs.org/
2. Choose the LTS version
3. **Restart your computer** after installation
4. Open a new terminal and try: `node --version`

---

### ❌ Problem: "Cannot connect to database" or "ECONNREFUSED"

**Cause:** PostgreSQL is not running or wrong credentials

**Solution 1 - Check if PostgreSQL is running:**

**Windows:**
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Find "postgresql-x64-14" (or similar)
4. Status should be "Running"
5. If not, right-click → "Start"

**macOS:**
```bash
brew services list
# postgresql@14 should show "started"

# If not:
brew services start postgresql@14
```

**Linux:**
```bash
sudo systemctl status postgresql
# Should show "active (running)"

# If not:
sudo systemctl start postgresql
```

**Solution 2 - Check DATABASE_URL in .env:**
1. Open `.env` file
2. Verify password is correct
3. Format should be: `postgresql://postgres:PASSWORD@localhost:5432/pod_digitizer`

**Solution 3 - Test database connection manually:**
```bash
psql -U postgres -d pod_digitizer
# Enter your password when prompted
# Should connect successfully
```

---

### ❌ Problem: "Port 5000 already in use"

**Cause:** Another program is using port 5000

**Solution 1 - Change Port:**
1. Open `.env` file
2. Change `PORT=5000` to `PORT=5001`
3. Save the file
4. Restart the server: `npm run dev`
5. Server will now run on `http://localhost:5001`

**Solution 2 - Kill the Process Using Port 5000:**

**macOS/Linux:**
```bash
lsof -ti:5000 | xargs kill
```

**Windows (PowerShell as Administrator):**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
```

---

### ❌ Problem: "Prisma schema not found" or "Cannot find module '@prisma/client'"

**Cause:** Prisma Client not generated

**Solution:**
```bash
# Regenerate Prisma Client
npm run prisma:generate

# If still not working, try:
npx prisma generate

# Then restart server
npm run dev
```

---

### ❌ Problem: "npm install" fails with errors

**Cause:** Corrupted npm cache or node_modules

**Solution:**
```bash
# Step 1: Clear npm cache
npm cache clean --force

# Step 2: Delete node_modules and package-lock.json
# macOS/Linux:
rm -rf node_modules package-lock.json

# Windows (Command Prompt):
rmdir /s /q node_modules
del package-lock.json

# Windows (PowerShell):
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Step 3: Reinstall
npm install
```

---

### ❌ Problem: Server crashes immediately or shows "MODULE_NOT_FOUND"

**Cause:** Missing dependencies or environment variables

**Solution:**

1. **Check .env file exists:**
   ```bash
   # macOS/Linux:
   ls -la | grep .env
   
   # Windows:
   dir | findstr .env
   ```
   
2. **Verify all values in .env are filled** (no "your-" placeholders)

3. **Reinstall dependencies:**
   ```bash
   npm install
   ```

4. **Check Node.js version:**
   ```bash
   node --version
   # Should be v18.x.x or higher
   ```

5. **Restart server:**
   ```bash
   npm run dev
   ```

---

### ❌ Problem: "Invalid API key" when uploading POD

**Cause:** Gemini API key is incorrect or expired

**Solution:**

1. **Check API key in .env:**
   - Open `.env` file
   - Verify `GEMINI_API_KEY` value starts with `AIza`
   - No extra spaces or quotes around the key

2. **Verify key is active:**
   - Go to: https://aistudio.google.com/app/apikey
   - Check if your key is listed and active
   - If expired, create a new key

3. **Restart server after changing .env:**
   ```bash
   # Press Ctrl+C to stop
   npm run dev
   ```

---

### ❌ Problem: Database migration fails

**Cause:** Database schema conflict or connection issues

**Solution:**

**Option 1 - Reset Database (WARNING: Deletes all data):**
```bash
npx prisma migrate reset
# Type 'y' when prompted
# This will recreate all tables and run seed again
```

**Option 2 - Manual Reset:**
```bash
# Drop database
psql -U postgres -c "DROP DATABASE pod_digitizer;"

# Recreate database
psql -U postgres -c "CREATE DATABASE pod_digitizer;"

# Run migrations again
npm run prisma:migrate
npm run seed
```

---

### ❌ Problem: "EACCES: permission denied" errors

**Cause:** Insufficient permissions

**Solution:**

**macOS/Linux:**
```bash
# Fix npm permissions
sudo chown -R $USER ~/.npm

# Fix project folder permissions
sudo chown -R $USER /path/to/pod-digitizer-mvp
```

**Windows:**
- Run Command Prompt or PowerShell as Administrator
- Navigate to project folder
- Run commands again

---

## 🎯 WHAT'S NEXT?

### Your Backend is Fully Operational! 🎉

Now you have several options:

---

### **Option 1: Test with Postman** (Recommended First Step)

Learn how the API works by testing all endpoints:

1. **Download Postman:** https://www.postman.com/downloads/
2. **Import Collection** (or create requests manually)
3. **Test all endpoints:**
   - Login and get token
   - Create trips
   - Upload POD images (test AI analysis!)
   - Approve/reject PODs
   - View analytics

**Test Accounts (from seed data):**
- Admin: `admin@poddigitizer.com` / `admin123`
- Driver: `raju@poddigitizer.com` / `driver123`

---

### **Option 2: Build Admin Dashboard** (Recommended Next)

Create a web interface to manage the system:

**What it includes:**
- Login page
- Dashboard with statistics
- Trip management (create, assign, track)
- POD review interface (see AI-extracted data)
- Customer management
- Driver management
- Analytics and reports

**Tech Stack:**
- React 18 with Vite
- Tailwind CSS
- shadcn/ui components
- React Router
- Axios for API calls

**Time Estimate:** 2-3 days of focused development

**Benefit:** You can start using the system immediately!

---

### **Option 3: Build Mobile App**

Create a native mobile app for drivers:

**What it includes:**
- Driver login
- View assigned trips
- Camera integration for POD scanning
- Upload POD images
- Offline mode
- Push notifications

**Tech Stack:**
- Flutter (iOS + Android from one codebase)
- Firebase for notifications
- SQLite for offline storage

**Time Estimate:** 3-4 weeks of development

---

### **Option 4: Add Integrations**

Connect to other business systems:

- **Accounting Software:** Tally, QuickBooks, Zoho Books
- **Email:** Automated notifications to customers
- **SMS:** Driver notifications via Twilio
- **Cloud Storage:** Auto-backup PODs to Google Drive
- **Webhooks:** Integrate with custom systems

---

## 📚 USEFUL COMMANDS REFERENCE

```bash
# ===== Server Management =====

# Start development server
npm run dev

# Stop server
# Press Ctrl+C in terminal where server is running

# Start production server
npm start

# ===== Database Management =====

# View database in browser (GUI)
npm run prisma:studio
# Opens at http://localhost:5555

# Generate Prisma Client
npm run prisma:generate

# Create new migration
npm run prisma:migrate

# Reset database (deletes all data!)
npx prisma migrate reset

# Run seed script again
npm run seed

# ===== Troubleshooting =====

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check for outdated packages
npm outdated

# Update packages
npm update

# ===== Logs & Debugging =====

# View server logs
# Just look at terminal where server is running

# Check Node.js version
node --version

# Check npm version
npm --version

# Check PostgreSQL version
psql --version

# Test database connection
psql -U postgres -d pod_digitizer
```

---

## 📖 API DOCUMENTATION QUICK REFERENCE

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected routes require JWT token in header:
```
Authorization: Bearer <your-token-here>
```

---

### Test Accounts (After Seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@poddigitizer.com | admin123 |
| Driver 1 | raju@poddigitizer.com | driver123 |
| Driver 2 | vijay@poddigitizer.com | driver123 |

---

### Key Endpoints

#### **Authentication**
```
POST   /api/auth/register       Register new user
POST   /api/auth/login          User login
GET    /api/auth/me             Get current user info
```

#### **Trips**
```
GET    /api/trips               List all trips (with filters)
POST   /api/trips               Create new trip (Admin only)
GET    /api/trips/:id           Get trip details
PATCH  /api/trips/:id/status    Update trip status
DELETE /api/trips/:id           Delete trip (Admin only)
```

#### **PODs (Proof of Delivery)**
```
POST   /api/pods/upload         Upload POD image (Driver)
                                 🤖 AI analyzes automatically
GET    /api/pods                List all PODs
GET    /api/pods/:id            Get POD details
PATCH  /api/pods/:id/approve    Approve POD (Admin/Manager)
PATCH  /api/pods/:id/reject     Reject POD (Admin/Manager)
```

#### **Customers**
```
GET    /api/customers           List all customers
POST   /api/customers           Create customer (Admin)
GET    /api/customers/:id       Get customer details
PATCH  /api/customers/:id       Update customer (Admin)
```

#### **Users**
```
GET    /api/users               List all users (Admin only)
GET    /api/users/drivers       List all drivers
PATCH  /api/users/:id/toggle    Activate/deactivate user
```

#### **Analytics**
```
GET    /api/analytics/dashboard Get dashboard statistics
```

**Full API Documentation:** See `SETUP.md` in backend folder

---

## 📂 PROJECT STRUCTURE

```
pod-digitizer-mvp/
└── backend/
    ├── prisma/
    │   └── schema.prisma           # Database schema definition
    │
    ├── src/
    │   ├── routes/                 # API endpoint handlers
    │   │   ├── auth.routes.js      # Login, register
    │   │   ├── trip.routes.js      # Trip management
    │   │   ├── pod.routes.js       # POD upload & AI analysis
    │   │   ├── customer.routes.js  # Customer management
    │   │   ├── user.routes.js      # User management
    │   │   └── analytics.routes.js # Dashboard statistics
    │   │
    │   ├── middleware/
    │   │   └── auth.middleware.js  # JWT authentication
    │   │
    │   ├── server.js               # Main Express application
    │   └── seed.js                 # Database seeder
    │
    ├── uploads/                    # POD images stored here
    ├── node_modules/               # Installed packages
    │
    ├── package.json                # Project dependencies
    ├── .env                        # Environment variables (you create this)
    ├── .env.example                # Environment template
    │
    ├── SETUP.md                    # Detailed technical documentation
    ├── GEMINI_SETUP.md             # Gemini API specific instructions
    └── INSTALLATION_GUIDE.md       # This file
```

---

## ✅ INSTALLATION CHECKLIST

Use this checklist to track your progress:

- [ ] Node.js v18+ installed and verified
- [ ] PostgreSQL v14+ installed and running
- [ ] Gemini API key obtained from Google AI Studio
- [ ] Project files extracted to accessible location
- [ ] Terminal opened in `backend` folder
- [ ] Database `pod_digitizer` created in PostgreSQL
- [ ] Database connection string prepared
- [ ] `.env` file created from `.env.example`
- [ ] All values in `.env` filled in (no placeholders)
- [ ] `npm install` completed successfully
- [ ] `npm run prisma:generate` completed
- [ ] `npm run prisma:migrate` completed
- [ ] `npm run seed` completed (test accounts created)
- [ ] Server starts with `npm run dev` (no errors)
- [ ] Health endpoint returns success in browser
- [ ] Login API returns token (tested with curl/Postman)
- [ ] Test credentials saved for future use

**All checked? CONGRATULATIONS - YOU'RE DONE! 🎊**

---

## 🎉 SUCCESS!

**If you completed all steps, you now have:**

✅ **Fully functional REST API** running on `http://localhost:5000`  
✅ **PostgreSQL database** with all tables and relations  
✅ **Sample data** - 3 users, 3 customers, 3 trips ready for testing  
✅ **AI-powered POD analysis** using Google Gemini Vision  
✅ **Complete authentication system** with JWT tokens  
✅ **6 API modules** for all logistics operations  
✅ **Production-ready codebase** with clean architecture  

---

## 💡 TIPS FOR SUCCESS

1. **Keep the server terminal open** - don't close it
2. **Save your test credentials** - you'll use them often
3. **Use Postman for testing** - much easier than curl
4. **Check server logs** when things go wrong - errors are shown there
5. **Restart server after changing .env** - environment changes need restart
6. **Read error messages carefully** - they usually tell you what's wrong
7. **Ask for help** if stuck - troubleshooting section covers common issues

---

## 📞 NEED HELP?

**If you're stuck:**

1. **Check the Troubleshooting section** above
2. **Look at server logs** in the terminal where it's running
3. **Verify .env values** are correct
4. **Try restarting** the server (Ctrl+C, then `npm run dev`)
5. **Check PostgreSQL is running**
6. **Test database connection** with `psql -U postgres -d pod_digitizer`

**Common Issues:**
- "Can't connect to database" → Check PostgreSQL is running, check .env
- "Port in use" → Change PORT in .env or kill the process
- "Module not found" → Run `npm install` again
- "Invalid API key" → Check GEMINI_API_KEY in .env

---

## 🚀 READY TO BUILD?

Your backend is fully operational! Choose your next step:

1. **Test the APIs** with Postman
2. **Build the Admin Dashboard** (React web app)
3. **Build the Mobile App** (Flutter for drivers)
4. **Add integrations** (accounting, email, SMS)

**The foundation is complete - now let's build the interface!** 🔥

---

**Version:** 1.0.0  
**Last Updated:** November 21, 2024  
**System:** POD Digitizer MVP Backend  
**Tech Stack:** Node.js 18+, Express 4.x, PostgreSQL 14+, Prisma 5.x, Google Gemini AI
