# 🚀 POD Digitizer MVP - Complete Setup Guide

## 📦 What We've Built

A **complete backend system** for POD Digitizer with:
- ✅ User authentication (JWT)
- ✅ Trip management (create, assign, track)
- ✅ POD upload with AI analysis
- ✅ Admin approval workflow
- ✅ Customer & driver management
- ✅ Analytics dashboard
- ✅ PostgreSQL database with Prisma ORM

---

## 🛠️ Prerequisites

Before starting, make sure you have:
1. **Node.js 18+** installed ([Download](https://nodejs.org/))
2. **PostgreSQL 14+** installed ([Download](https://www.postgresql.org/download/))
3. **Anthropic API Key** ([Get one](https://console.anthropic.com/))

---

## 🚀 Quick Start (15 Minutes)

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Setup PostgreSQL Database

**Option A: Local PostgreSQL**
```bash
# Create database
createdb pod_digitizer

# Or using psql:
psql -U postgres
CREATE DATABASE pod_digitizer;
\q
```

**Option B: Use a Cloud Database**
- [Supabase](https://supabase.com/) (Free tier available)
- [Neon](https://neon.tech/) (Free tier available)
- [Railway](https://railway.app/)

### Step 3: Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env and fill in your values:
# - DATABASE_URL (your PostgreSQL connection string)
# - ANTHROPIC_API_KEY (your Claude API key)
# - JWT_SECRET (any random string, e.g., use: openssl rand -base64 32)
```

**Example .env:**
```env
DATABASE_URL="postgresql://username:password@localhost:5432/pod_digitizer?schema=public"
PORT=5000
NODE_ENV=development
JWT_SECRET="your-super-secret-jwt-key-change-this"
JWT_EXPIRES_IN="7d"
ANTHROPIC_API_KEY="sk-ant-your-key-here"
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE=10485760
FRONTEND_URL="http://localhost:5173"
```

### Step 4: Initialize Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Run database migrations (creates all tables)
npm run prisma:migrate

# Seed with sample data (optional but recommended)
npm run seed
```

### Step 5: Start the Server

```bash
npm run dev
```

You should see:
```
🚀 ================================================
🚚 POD Digitizer MVP Backend
================================================
📍 Server running on: http://localhost:5000
🌍 Environment: development
🔗 API Base: http://localhost:5000/api
💚 Health: http://localhost:5000/api/health
================================================
```

### Step 6: Test It!

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@poddigitizer.com","password":"admin123"}'
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

### 🔐 Auth Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "User Name",
  "role": "ADMIN|DRIVER|MANAGER",
  "phone": "+91-1234567890"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@poddigitizer.com",
  "password": "admin123"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "user": { "id": "...", "email": "...", "name": "...", "role": "..." },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

---

### 🚚 Trip Endpoints

#### List Trips
```http
GET /api/trips?status=ASSIGNED&page=1&limit=20
Authorization: Bearer <token>
```

Query params:
- `status`: Filter by trip status
- `driverId`: Filter by driver
- `customerId`: Filter by customer
- `search`: Search by LR number, customer, or driver name
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)

#### Get Single Trip
```http
GET /api/trips/:id
Authorization: Bearer <token>
```

#### Create Trip (Admin/Manager only)
```http
POST /api/trips
Authorization: Bearer <token>
Content-Type: application/json

{
  "lrNumber": "LR-2024-004",
  "customerId": "customer-uuid",
  "driverId": "driver-uuid",
  "goodsDescription": "Electronics - 50 boxes",
  "quantity": "50",
  "fromLocation": "Mumbai",
  "toLocation": "Delhi"
}
```

#### Update Trip Status
```http
PATCH /api/trips/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "IN_TRANSIT|DELIVERED|etc"
}
```

Valid statuses: `ASSIGNED`, `IN_TRANSIT`, `DELIVERED`, `POD_SUBMITTED`, `VERIFIED`, `COMPLETED`, `CANCELLED`

---

### 📄 POD Endpoints

#### Upload POD (with AI Analysis)
```http
POST /api/pods/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

tripId: <trip-uuid>
pod_image: <image file>
```

#### List PODs
```http
GET /api/pods?status=PENDING&page=1
Authorization: Bearer <token>
```

#### Get Single POD
```http
GET /api/pods/:id
Authorization: Bearer <token>
```

#### Approve POD (Admin/Manager only)
```http
PATCH /api/pods/:id/approve
Authorization: Bearer <token>
Content-Type: application/json

{
  "verificationNotes": "Looks good, approved!"
}
```

#### Reject POD (Admin/Manager only)
```http
PATCH /api/pods/:id/reject
Authorization: Bearer <token>
Content-Type: application/json

{
  "verificationNotes": "Image is blurry, please resubmit"
}
```

---

### 👥 Customer Endpoints

#### List Customers (Admin/Manager only)
```http
GET /api/customers?search=abc&page=1
Authorization: Bearer <token>
```

#### Create Customer
```http
POST /api/customers
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Customer Ltd",
  "email": "contact@newcustomer.com",
  "phone": "+91-1234567890",
  "address": "123 Street, City",
  "gstin": "27AAAAA0000A1Z5"
}
```

---

### 👤 User Endpoints

#### List Users
```http
GET /api/users?role=DRIVER
Authorization: Bearer <token>
```

#### Get All Drivers (for trip assignment)
```http
GET /api/users/drivers
Authorization: Bearer <token>
```

---

### 📊 Analytics Endpoints

#### Dashboard Stats (Admin/Manager only)
```http
GET /api/analytics/dashboard
Authorization: Bearer <token>
```

Response:
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalTrips": 150,
      "activeTrips": 45,
      "completedTrips": 100,
      "pendingPods": 12,
      "totalDrivers": 25,
      "totalCustomers": 50
    },
    "tripsByStatus": {
      "ASSIGNED": 15,
      "IN_TRANSIT": 20,
      "DELIVERED": 10
    },
    "recentTrips": [...],
    "recentPods": [...]
  }
}
```

---

## 🗄️ Database Schema

### Users Table
- `id` (UUID)
- `email` (unique)
- `password` (hashed)
- `name`
- `role` (ADMIN | DRIVER | MANAGER)
- `phone`
- `isActive`

### Customers Table
- `id` (UUID)
- `name`
- `email`
- `phone`
- `address`
- `gstin`

### Trips Table
- `id` (UUID)
- `lrNumber` (unique)
- `customerId` (foreign key)
- `driverId` (foreign key)
- `goodsDescription`
- `quantity`
- `fromLocation`
- `toLocation`
- `status` (enum)
- `assignedAt`, `deliveredAt`, `completedAt`

### PODs Table
- `id` (UUID)
- `tripId` (foreign key, unique)
- `imageUrl`
- `extractedLrNumber`, `extractedDate`, etc. (AI extracted)
- `signaturePresent`, `stampPresent`
- `status` (PENDING | APPROVED | REJECTED | FLAGGED)
- `verifiedById` (foreign key)
- `verifiedAt`

---

## 🧪 Testing the System

### Test Account Credentials (after seeding)

**Admin:**
- Email: `admin@poddigitizer.com`
- Password: `admin123`

**Driver 1:**
- Email: `raju@poddigitizer.com`
- Password: `driver123`

**Driver 2:**
- Email: `vijay@poddigitizer.com`
- Password: `driver123`

### Testing Workflow

1. **Login as Admin**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@poddigitizer.com","password":"admin123"}'
   ```
   Copy the `token` from response.

2. **Create a Trip**
   ```bash
   curl -X POST http://localhost:5000/api/trips \
     -H "Authorization: Bearer <token>" \
     -H "Content-Type: application/json" \
     -d '{
       "lrNumber": "LR-TEST-001",
       "customerId": "1",
       "driverId": "<driver-id-from-seed>",
       "goodsDescription": "Test Goods",
       "fromLocation": "Pune",
       "toLocation": "Mumbai"
     }'
   ```

3. **Upload POD** (as Driver using Postman or similar tool with file upload)

4. **Approve POD** (as Admin)

---

## 🐛 Troubleshooting

### Database connection failed
- Check PostgreSQL is running: `pg_isready`
- Verify DATABASE_URL in `.env`
- Test connection: `psql $DATABASE_URL`

### Prisma errors
- Regenerate client: `npm run prisma:generate`
- Reset database: `npx prisma migrate reset`

### Port already in use
- Change PORT in `.env`
- Or kill existing process: `lsof -ti:5000 | xargs kill`

### AI analysis fails
- Check ANTHROPIC_API_KEY is valid
- Verify you have API credits
- Check image file size < 10MB

---

## 📁 Project Structure

```
backend/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── routes/                # API routes
│   │   ├── auth.routes.js
│   │   ├── trip.routes.js
│   │   ├── pod.routes.js
│   │   ├── customer.routes.js
│   │   ├── user.routes.js
│   │   └── analytics.routes.js
│   ├── middleware/
│   │   └── auth.middleware.js # JWT authentication
│   ├── server.js              # Main Express app
│   └── seed.js                # Database seeder
├── uploads/                   # POD images stored here
├── package.json
├── .env.example
└── .env                       # Your environment variables
```

---

## 🎯 What's Next?

Now that the backend is running, we need to build:

1. **Admin Web Dashboard** (React)
   - Trip management UI
   - POD review interface
   - Analytics charts
   - User management

2. **Mobile App** (Flutter)
   - Driver login
   - View assigned trips
   - Camera to scan PODs
   - Offline mode

Would you like me to build the **Admin Dashboard** next? It will connect to this backend and give you a full working system! 🚀

---

## 🆘 Need Help?

- Backend running? Check: `http://localhost:5000/api/health`
- Database issues? Run: `npm run prisma:studio` (opens DB GUI)
- API not working? Check console logs for errors

**Ready to build the frontend? Let's go!** 🔥
