# Backend Setup Guide

## 🔧 Quick Fix Summary

I've fixed the following issues in your backend:

1. ✅ **Updated route imports** - Fixed the `Cannot find module '../controllers/authController'` error by updating imports to use the new controller structure
2. ✅ **Created missing utility files** - Added `emailUtils.js` and `jwtUtils.js` 
3. ✅ **Fixed deprecation warnings** - Removed deprecated MongoDB options
4. ✅ **Created .env file** - Added environment configuration file

## 🗄️ MongoDB Setup (REQUIRED)

Your backend needs a MongoDB database to run. You have two options:

### Option 1: MongoDB Atlas (Cloud - Recommended for Development)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new cluster (free tier available)
3. Click "Connect" and get your connection string
4. Update the `MONGODB_URI` in your `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/k12_edutech_dev?retryWrites=true&w=majority
   ```

### Option 2: Local MongoDB Installation

1. Download and install [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   - **Windows**: MongoDB should start automatically, or run `net start MongoDB`
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`
3. The default connection string is already configured in `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/k12_edutech_dev
   ```

## 📧 Email Setup (OPTIONAL for Testing)

To enable email features (registration verification, password reset):

### Using Gmail:

1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account → Security → 2-Step Verification → App passwords
   - Create a new app password for "Mail"
3. Update these in your `.env` file:
   ```
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-character-app-password
   SMTP_FROM=your-email@gmail.com
   ```

**Note**: Without email configuration, registration/verification won't send emails but the API will still work.

## 🚀 Starting the Backend

Once MongoDB is running, start your backend:

```bash
cd backend
npm start
```

You should see:
```
✅ MongoDB Connected: ...
🚀 Server running on port 5000
🌍 Environment: development
📊 Health check: http://localhost:5000/health
```

## ✅ Verify It's Working

Test the health endpoint:
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2025-10-10T...",
  "uptime": 1.234,
  "environment": "development"
}
```

## 🔑 API Endpoints Available

- `POST /api/auth/register` - Register new user
- `POST /api/auth/verify-email` - Verify email with token
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

## 🛠️ Troubleshooting

### Error: "MONGODB_URI not defined"
- Make sure the `.env` file exists in the `backend/` directory
- Check that the file contains `MONGODB_URI=...`

### Error: "connect ECONNREFUSED"
- MongoDB is not running
- Check your MongoDB connection string
- For local MongoDB, ensure the service is started

### Error: "Email sending error"
- Email configuration is incorrect or missing
- For development, you can ignore this if you don't need email features
- The API will still return success responses

## 📝 Environment Variables Reference

```env
# Server
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=your-mongodb-connection-string

# Frontend
FRONTEND_URL=http://localhost:3000

# JWT
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
```

## 🎯 Next Steps

1. ✅ Choose and set up MongoDB (Atlas or Local)
2. ✅ Update `.env` with your MongoDB connection string
3. ✅ (Optional) Configure email settings
4. ✅ Start the backend with `npm start`
5. ✅ Test the `/health` endpoint
6. ✅ Start your frontend application

---

**All code issues have been fixed! You just need to configure MongoDB to get started.**

