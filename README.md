# Loan Origination Application

A comprehensive loan origination system with role-based access for Applicants, Makers, and Checkers.

## 🏗️ Architecture

- **Frontend**: React 18 + Vite + Bootstrap 5
- **Backend**: Spring Boot 3 + Spring Security + JPA
- **Database**: Oracle XE 21c
- **Authentication**: JWT-based stateless authentication
- **File Storage**: Local file system with metadata in database

## Project Structure
```
Loan_origination/
├── frontend/                 # React/Vite application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── vite.config.js
├── backend/                 # Spring Boot application
│   ├── src/main/java/com/loanapp/
│   │   ├── controller/     # REST controllers
│   │   ├── service/        # Business logic layer
│   │   ├── repository/     # Data access layer
│   │   ├── model/          # JPA entities
│   │   ├── dto/            # Data transfer objects
│   │   ├── config/         # Configuration classes
│   │   └── security/       # Security components
│   ├── pom.xml
│   └── application.properties
├── database/               # Database setup scripts
│   ├── setup.sql          # Schema and initial data
│   └── sample_data.sql    # Additional test data
├── DEPLOYMENT_GUIDE.md    # Detailed deployment instructions
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- Oracle XE 21c
- Maven 3.6+

### 1. Database Setup
```bash
# Run as Oracle SYSTEM user
sqlplus system/password@localhost:1521/XE @database/setup.sql

# Optional: Load sample data
sqlplus loan_app/password@localhost:1521/XE @database/sample_data.sql
```

### 2. Backend Setup
```bash
cd backend/
mvn clean install
mvn spring-boot:run
```
Backend runs on: `http://localhost:8080`

### 3. Frontend Setup
```bash
cd frontend/
npm install
npm run dev
```
Frontend runs on: `http://localhost:5173`

## 👥 User Roles & Permissions

### 🏠 LOAN_APPLICANT
- Create and submit loan applications
- Upload required documents
- Track application status and history
- View personal dashboard with application statistics

### 🔍 MAKER
- Review submitted applications
- Verify documents and applicant information
- Forward applications to checker or return for corrections
- Reject applications with reasons

### ✅ CHECKER
- Final approval/rejection authority
- Review maker-verified applications
- Return applications to maker if needed
- Complete audit trail access

## 🔄 Application Workflow

```
DRAFT → SUBMITTED → PENDING_WITH_MAKER → PENDING_WITH_CHECKER → APPROVED/REJECTED
   ↑         ↓              ↓                    ↓
   └─────────┴──────────────┴────────────────────┘
              (Return for corrections)
```

1. **Application Creation**: Applicant fills multi-step form
2. **Document Upload**: Required documents uploaded and validated
3. **Submission**: Application moves to SUBMITTED status
4. **Maker Review**: Verification of data and documents
5. **Checker Approval**: Final decision with risk assessment
6. **Completion**: APPROVED or REJECTED with full audit trail

## 🎯 Key Features

### Multi-Step Application Form
- Personal Information
- Contact Details
- Employment Information
- Financial Details
- Loan Requirements
- Document Upload with drag-drop
- Review and Submit

### Document Management
- Multiple document types support
- File upload with validation
- Document verification workflow
- Secure file storage and retrieval

### Role-Based Dashboards
- Application statistics and metrics
- Filtered views by status and priority
- Quick action buttons
- Real-time status updates

### Audit Trail
- Complete history of all actions
- User attribution for all changes
- Timestamp tracking
- Comments and reasons for decisions

## 🔐 Security Features

- JWT-based authentication
- Role-based access control
- Password encryption with BCrypt
- CORS configuration
- Input validation and sanitization
- Secure file upload handling

## 🛠️ API Endpoints

📚 **API Documentation**: [View in Postman](https://documenter.getpostman.com/view/33431904/2sB3HrkxF1)

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Loan Applications
- `POST /api/applications` - Create application
- `PUT /api/applications/{id}` - Update application
- `POST /api/applications/{id}/submit` - Submit application
- `GET /api/applications/my` - Get user's applications

### Documents
- `POST /api/documents/upload` - Upload a document
- `GET /api/documents/{id}` - Get document by ID
- `GET /api/applications/{id}/documents` - Get all documents for an application

### Maker Operations
- `GET /api/maker/applications` - Get pending applications
- `POST /api/maker/applications/{id}/verify` - Verify application
- `POST /api/maker/applications/{id}/reject` - Reject application

### Checker Operations
- `GET /api/checker/applications` - Get pending applications
- `POST /api/checker/applications/{id}/approve` - Approve application
- `POST /api/checker/applications/{id}/reject` - Reject application

### Document Management
- `POST /api/documents/upload` - Upload document
- `GET /api/documents/application/{id}` - List documents
- `GET /api/documents/{id}/download` - Download document

## 🧪 Default Test Users

| Role | Email | Password |
|------|-------|----------|
| Applicant | john.doe@example.com | password |
| Maker | jane.smith@example.com | password |
| Checker | bob.johnson@example.com | password |

## 📚 Documentation

- [Deployment Guide](DEPLOYMENT_GUIDE.md) - Complete deployment instructions
- [Database Schema](database/setup.sql) - Database structure and setup
- API documentation available via Spring Boot Actuator

## 🔧 Configuration

### Backend Configuration (`application.properties`)
```properties
# Database
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
spring.datasource.username=loan_app
spring.datasource.password=password

# JWT
jwt.secret=your-secret-key
jwt.expiration=86400000

# File Upload
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB
```

### Frontend Configuration (`vite.config.js`)
```javascript
export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:8080'
    }
  }
})
```

## 🚀 Production Deployment

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed production deployment instructions including:
- Database setup and configuration
- Application server deployment
- Web server configuration
- Security hardening
- Monitoring and logging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
