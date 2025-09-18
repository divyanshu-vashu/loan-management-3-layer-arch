My Workspace
Search collections
loan -javaspringboot
Version
CURRENT
Language
loan -javaspringboot
﻿

POST
register
http://localhost:8080/api/auth/register
﻿

Body
raw (json)
json
{
    "fullName": "Postman User",
    "email": "postman1@test.com",
    "password": "password123",
    "phoneNumber": "1234567890",
    "role": "LOAN_APPLICANT"
}
POST
register maker
http://localhost:8080/api/auth/register
﻿

Body
raw (json)
json
{
    "fullName": "admin User",
    "email": "admin@test.com",
    "password": "password123",
    "phoneNumber": "1234567890",
    "role": "MAKER"
}
POST
register checker
http://localhost:8080/api/auth/register
﻿

Body
raw (json)
json
{
    "fullName": "Postman User",
    "email": "superadmin@test.com",
    "password": "password123",
    "phoneNumber": "1234567890",
    "role": "CHECKER"
}
POST
login
http://localhost:8080/api/auth/login
﻿

Body
raw (json)
json
{
    "email": "postman1@test.com",
    "password": "password123"
}
POST
login maker
http://localhost:8080/api/auth/login
﻿

Body
raw (json)
json
{
    "email": "admin@test.com",
    "password": "password123"
}
POST
login CHECKER
http://localhost:8080/api/auth/login
﻿

Body
raw (json)
json
{
    "email": "admin@test.com",
    "password": "password123"
}
GET
fetch applicatant
http://localhost:8080/api/applicant/applications
﻿

Authorization
Bearer Token
Token
<token>
POST
submit application
http://localhost:8080/api/applicant/applications
﻿

Authorization
Bearer Token
Token
<token>
Body
raw (json)
View More
json
{
    "fullName": "Postman User",
    "dateOfBirth": "1990-05-15",
    "currentAddress": "123 Postman Lane, Test City",
    "mobileNumber": "1234567890",
    "emailAddress": "postman1@test.com",
    "employmentStatus": "Salaried",
    "companyName": "Tech Corp",
    "monthlyIncome": 75000.00,
    "loanType": "Personal Loan",
    "desiredLoanAmount": 500000.00,
    "loanTenureMonths": 36,
    "loanPurpose": "Home Renovation"
}
GET
maker/{id}
http://localhost:8080/api/maker/applications/8
﻿

Authorization
Bearer Token
Token
<token>
POST
maker/{id}/verify
http://localhost:8080/api/maker/applications/8/verify
﻿

Authorization
Bearer Token
Token
<token>
Body
raw (json)
json
{
    "notes": "Application approved after thorough verification"
}
GET
checker/{id}
http://localhost:8080/api/checker/applications/8
﻿

Authorization
Bearer Token
Token
<token>
POST
checker/{id}/verify
http://localhost:8080/api/checker/applications/8/approve
﻿

Authorization
Bearer Token
Token
<token>
Body
raw (json)
json
{
    "notes": "Application approved after thorough verification"
}

Online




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

-- Create sequences
CREATE SEQUENCE USER_SEQ START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE LOAN_APP_SEQ START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE DOCUMENT_SEQ START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE HISTORY_SEQ START WITH 1 INCREMENT BY 1;

-- Create USERS table
CREATE TABLE USERS (
    USER_ID NUMBER PRIMARY KEY,
    FULL_NAME VARCHAR2(100) NOT NULL,
    EMAIL VARCHAR2(100) NOT NULL UNIQUE,
    PASSWORD VARCHAR2(100) NOT NULL,
    PHONE_NUMBER VARCHAR2(15),
    ROLE VARCHAR2(20) NOT NULL CHECK (ROLE IN ('LOAN_APPLICANT', 'MAKER', 'CHECKER')),
    CREATED_AT TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UPDATED_AT TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    IS_ACTIVE NUMBER(1) DEFAULT 1
);

-- Create LOAN_APPLICATIONS table
CREATE TABLE LOAN_APPLICATIONS (
    APPLICATION_ID NUMBER PRIMARY KEY,
    APPLICANT_ID NUMBER NOT NULL,
    FULL_NAME VARCHAR2(100) NOT NULL,
    DATE_OF_BIRTH DATE,
    GENDER VARCHAR2(10),
    MARITAL_STATUS VARCHAR2(20),
    NATIONALITY VARCHAR2(50),
    CURRENT_ADDRESS VARCHAR2(500),
    PERMANENT_ADDRESS VARCHAR2(500),
    MOBILE_NUMBER VARCHAR2(15),
    EMAIL_ADDRESS VARCHAR2(100),
    EMPLOYMENT_STATUS VARCHAR2(50),
    COMPANY_NAME VARCHAR2(200),
    OCCUPATION VARCHAR2(100),
    DATE_OF_JOINING DATE,
    WORK_ADDRESS VARCHAR2(500),
    MONTHLY_INCOME NUMBER(15,2),
    OTHER_INCOME NUMBER(15,2),
    EXISTING_EMIS NUMBER(15,2),
    BANK_ACCOUNT_DETAILS VARCHAR2(200),
    LOAN_TYPE VARCHAR2(50) NOT NULL,
    DESIRED_LOAN_AMOUNT NUMBER(15,2) NOT NULL,
    LOAN_TENURE_MONTHS NUMBER,
    LOAN_PURPOSE VARCHAR2(500),
    STATUS VARCHAR2(30) DEFAULT 'DRAFT' CHECK (STATUS IN ('DRAFT', 'SUBMITTED', 'PENDING_WITH_MAKER', 'PENDING_WITH_CHECKER', 'APPROVED', 'REJECTED', 'RETURNED_TO_APPLICANT')),
    ASSIGNED_MAKER_ID NUMBER,
    ASSIGNED_CHECKER_ID NUMBER,
    MAKER_NOTES CLOB,
    CHECKER_NOTES CLOB,
    REJECTION_REASON VARCHAR2(1000),
    CREATED_AT TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UPDATED_AT TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    SUBMITTED_AT TIMESTAMP,
    MAKER_PROCESSED_AT TIMESTAMP,
    CHECKER_PROCESSED_AT TIMESTAMP,
    CONSTRAINT FK_APPLICANT FOREIGN KEY (APPLICANT_ID) REFERENCES USERS(USER_ID),
    CONSTRAINT FK_MAKER FOREIGN KEY (ASSIGNED_MAKER_ID) REFERENCES USERS(USER_ID),
    CONSTRAINT FK_CHECKER FOREIGN KEY (ASSIGNED_CHECKER_ID) REFERENCES USERS(USER_ID)
);

-- Create DOCUMENTS table
CREATE TABLE DOCUMENTS (
    DOCUMENT_ID NUMBER PRIMARY KEY,
    APPLICATION_ID NUMBER NOT NULL,
    DOCUMENT_TYPE VARCHAR2(100) NOT NULL,
    ORIGINAL_FILENAME VARCHAR2(200) NOT NULL,
    FILE_PATH VARCHAR2(500) NOT NULL,
    FILE_SIZE VARCHAR2(50),
    CONTENT_TYPE VARCHAR2(20),
    UPLOADED_AT TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    IS_VERIFIED NUMBER(1) DEFAULT 0,
    VERIFICATION_NOTES VARCHAR2(500),
    CONSTRAINT FK_DOC_APPLICATION FOREIGN KEY (APPLICATION_ID) REFERENCES LOAN_APPLICATIONS(APPLICATION_ID)
);

-- Create APPLICATION_HISTORY table
CREATE TABLE APPLICATION_HISTORY (
    HISTORY_ID NUMBER PRIMARY KEY,
    APPLICATION_ID NUMBER NOT NULL,
    USER_ID NUMBER NOT NULL,
    ACTION VARCHAR2(50) NOT NULL,
    FROM_STATUS VARCHAR2(30),
    TO_STATUS VARCHAR2(30),
    COMMENTS VARCHAR2(1000),
    ACTION_TIMESTAMP TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT FK_HIST_APPLICATION FOREIGN KEY (APPLICATION_ID) REFERENCES LOAN_APPLICATIONS(APPLICATION_ID),
    CONSTRAINT FK_HIST_USER FOREIGN KEY (USER_ID) REFERENCES USERS(USER_ID)
);

-- Create indexes for better performance
CREATE INDEX IDX_USERS_EMAIL ON USERS(EMAIL);
CREATE INDEX IDX_USERS_ROLE ON USERS(ROLE);
CREATE INDEX IDX_LOAN_APP_STATUS ON LOAN_APPLICATIONS(STATUS);
CREATE INDEX IDX_LOAN_APP_APPLICANT ON LOAN_APPLICATIONS(APPLICANT_ID);
CREATE INDEX IDX_LOAN_APP_MAKER ON LOAN_APPLICATIONS(ASSIGNED_MAKER_ID);
CREATE INDEX IDX_LOAN_APP_CHECKER ON LOAN_APPLICATIONS(ASSIGNED_CHECKER_ID);
CREATE INDEX IDX_DOCUMENTS_APP ON DOCUMENTS(APPLICATION_ID);
CREATE INDEX IDX_HISTORY_APP ON APPLICATION_HISTORY(APPLICATION_ID);

-- Insert sample users for testing
INSERT INTO USERS (USER_ID, FULL_NAME, EMAIL, PASSWORD, PHONE_NUMBER, ROLE) VALUES 
(USER_SEQ.NEXTVAL, 'John Doe', 'john.doe@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543210', 'LOAN_APPLICANT');

INSERT INTO USERS (USER_ID, FULL_NAME, EMAIL, PASSWORD, PHONE_NUMBER, ROLE) VALUES 
(USER_SEQ.NEXTVAL, 'Jane Smith', 'jane.smith@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543211', 'MAKER');

INSERT INTO USERS (USER_ID, FULL_NAME, EMAIL, PASSWORD, PHONE_NUMBER, ROLE) VALUES 
(USER_SEQ.NEXTVAL, 'Bob Johnson', 'bob.johnson@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543212', 'CHECKER');

-- Create triggers for updating timestamps
CREATE OR REPLACE TRIGGER TRG_USERS_UPDATE
    BEFORE UPDATE ON USERS
    FOR EACH ROW
BEGIN
    :NEW.UPDATED_AT := CURRENT_TIMESTAMP;
END;
/

CREATE OR REPLACE TRIGGER TRG_LOAN_APP_UPDATE
    BEFORE UPDATE ON LOAN_APPLICATIONS
    FOR EACH ROW
BEGIN
    :NEW.UPDATED_AT := CURRENT_TIMESTAMP;
END;
/

COMMIT;
