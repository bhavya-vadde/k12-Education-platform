# 🚀 API Quick Reference

## Server Info
- **Base URL**: `http://localhost:5000`
- **Status**: ✅ Running
- **Database**: ✅ Connected to MongoDB Atlas

## Quick Test Commands (PowerShell)

### 1. Health Check
```powershell
Invoke-RestMethod -Uri http://localhost:5000/health -Method GET
```

### 2. Register Student
```powershell
$user = @{
    name = "John Student"
    email = "john@example.com"
    password = "SecurePass123"
    role = "student"
    grade = "8"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:5000/api/auth/register -Method POST -Body $user -ContentType "application/json"
```

### 3. Register Teacher
```powershell
$teacher = @{
    name = "Jane Teacher"
    email = "jane.teacher@example.com"
    password = "SecurePass123"
    role = "teacher"
    phone = "+1234567890"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:5000/api/auth/register -Method POST -Body $teacher -ContentType "application/json"
```

### 4. Register Parent
```powershell
$parent = @{
    name = "Bob Parent"
    email = "bob.parent@example.com"
    password = "SecurePass123"
    role = "parent"
    phone = "+1234567890"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:5000/api/auth/register -Method POST -Body $parent -ContentType "application/json"
```

### 5. Login
```powershell
$login = @{
    email = "john@example.com"
    password = "SecurePass123"
    role = "student"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:5000/api/auth/login -Method POST -Body $login -ContentType "application/json"
```

### 6. Forgot Password
```powershell
$forgot = @{
    email = "john@example.com"
    role = "student"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:5000/api/auth/forgot-password -Method POST -Body $forgot -ContentType "application/json"
```

## Quick Test Commands (curl)

### Health Check
```bash
curl http://localhost:5000/health
```

### Register Student
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Student",
    "email": "john@example.com",
    "password": "SecurePass123",
    "role": "student",
    "grade": "8"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123",
    "role": "student"
  }'
```

## Frontend Integration (JavaScript/TypeScript)

### Registration
```typescript
const register = async (userData: {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'teacher' | 'parent';
  grade?: string;
  phone?: string;
}) => {
  const response = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  return response.json();
};
```

### Login
```typescript
const login = async (email: string, password: string, role: string) => {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password, role }),
  });
  return response.json();
};
```

### Verify Email
```typescript
const verifyEmail = async (token: string, email: string) => {
  const response = await fetch('http://localhost:5000/api/auth/verify-email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ token, email }),
  });
  return response.json();
};
```

### Forgot Password
```typescript
const forgotPassword = async (email: string, role: string) => {
  const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, role }),
  });
  return response.json();
};
```

### Reset Password
```typescript
const resetPassword = async (token: string, newPassword: string, role: string) => {
  const response = await fetch('http://localhost:5000/api/auth/reset-password', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ token, newPassword, role }),
  });
  return response.json();
};
```

## Common Response Formats

### Success Response
```json
{
  "message": "Operation successful",
  "user": {
    "id": "...",
    "email": "...",
    "name": "...",
    "role": "..."
  }
}
```

### Login Success Response
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "...",
    "email": "...",
    "role": "...",
    "grade": "...",
    "phone": "..."
  }
}
```

### Error Response
```json
{
  "error": "Error message here"
}
```

## Status Codes

- `200` - Success
- `201` - Created (registration)
- `400` - Bad Request (validation error)
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict (user already exists)
- `500` - Server Error

## Notes

- **Email Verification**: Required before login
- **JWT Token**: Expires in 7 days
- **Password**: Minimum requirements apply
- **Rate Limiting**: 100 requests per 15 minutes per IP

---

**All endpoints are ready to use! 🚀**

