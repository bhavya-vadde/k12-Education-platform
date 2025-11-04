# K-12 EduTech Backend

A comprehensive backend API for the K-12 Hybrid Learning Platform with MongoDB database and production-ready folder structure.

## 🏗️ Production Folder Structure

```
backend/
├── production/           # Production data storage
│   ├── collections/      # Database collection exports
│   ├── backups/          # Database backup files
│   ├── logs/             # Application logs
│   └── uploads/          # File uploads (images, documents)
├── config/               # Configuration files
│   └── db.js            # Database configuration
├── routes/               # API route handlers
├── models/               # Database models
├── middleware/           # Custom middleware
├── utils/                # Utility functions
└── server.js            # Main server file
```

## 🗄️ Database Collections

The system automatically creates and manages the following MongoDB collections:

### 1. **Users Collection** (`users`)
- Student, parent, teacher, and administrator accounts
- Personal information, contact details, preferences
- Grade level, school, and special learning needs

### 2. **OTP Verification** (`otp_verification`)
- Email-based OTP authentication
- Secure login without passwords
- Auto-expiring OTP codes

### 3. **Programs** (`programs`)
- Grade-specific curriculum programs
- Subject lists and descriptions
- Color coding for UI display

### 4. **Educational Content** (`educational_content`)
- Academic materials and resources
- AI-enabled learning content
- Creative arts, music, drama, and physical activities
- United Nations and international conference materials

### 5. **Student Progress** (`student_progress`)
- Learning progress tracking
- Time spent on content
- Completion scores and feedback

### 6. **Teacher Assignments** (`teacher_assignments`)
- Teacher-student assignments
- Due dates and instructions
- Completion status tracking

### 7. **Analytics** (`analytics`)
- User behavior tracking
- Learning analytics
- System usage statistics

### 8. **System Settings** (`system_settings`)
- Platform configuration
- Feature toggles
- System parameters

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB 6+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/k12_edutech_dev
   MONGODB_DEV_URI=mongodb://localhost:27017/k12_edutech_dev
   FRONTEND_URL=http://localhost:3000
   JWT_SECRET=your-secret-key
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📊 Database Operations

### Automatic Folder Creation
The system automatically creates production folders on startup:
- `production/` - Main production directory
- `production/collections/` - Collection data exports
- `production/backups/` - Database backups
- `production/logs/` - Application logs
- `production/uploads/` - File uploads

### Database Backup
```bash
# Manual backup
curl -X POST http://localhost:5000/api/admin/backup \
  -H "x-admin-key: your-admin-key"

# Or use npm script
npm run backup
```

### Health Check
```bash
curl http://localhost:5000/health
```

## 🔐 Security Features

- **Helmet.js** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API request throttling
- **Input Validation** - Joi schema validation
- **Authentication** - JWT-based auth with OTP
- **File Upload Security** - Multer with file type validation

## 📈 Performance Features

- **Database Indexing** - Optimized queries
- **Connection Pooling** - MongoDB connection management
- **Compression** - Response compression
- **Caching** - Redis integration ready
- **Load Balancing** - Horizontal scaling ready

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- --testPathPattern=auth
```

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/send-otp` - Send OTP to email
- `POST /api/auth/verify-otp` - Verify OTP and login
- `POST /api/auth/register` - User registration

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/students` - List students (teachers only)

### Educational Content
- `GET /api/content` - List educational content
- `GET /api/content/:id` - Get specific content
- `POST /api/content` - Create new content (admin only)

### Progress Tracking
- `GET /api/progress/:studentId` - Get student progress
- `POST /api/progress` - Update progress
- `GET /api/progress/analytics` - Progress analytics

## 🔧 Development

### Code Structure
- **ES6+** syntax with async/await
- **MVC pattern** for route organization
- **Middleware** for cross-cutting concerns
- **Error handling** with custom error classes
- **Logging** with Morgan and custom loggers

### Environment Variables
- **Development** - Local MongoDB, detailed logging
- **Production** - Production MongoDB, minimal logging
- **Testing** - Test database, mock services

## 🚀 Deployment

### Production Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Configure production MongoDB URI
- [ ] Set secure JWT secret
- [ ] Configure email service
- [ ] Set up SSL certificates
- [ ] Configure reverse proxy (nginx)
- [ ] Set up monitoring and logging
- [ ] Configure automated backups

### Docker Support
```bash
# Build image
docker build -t k12-edutech-backend .

# Run container
docker run -p 5000:5000 --env-file .env k12-edutech-backend
```

## 📞 Support

For technical support or questions:
- **Email**: support@k12edutech.com
- **Documentation**: [docs.k12edutech.com](https://docs.k12edutech.com)
- **Issues**: [GitHub Issues](https://github.com/your-org/k12-edutech-backend/issues)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ by the K-12 EduTech Team**
