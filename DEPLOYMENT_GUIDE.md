# Loan Origination System - Deployment Guide

## Prerequisites

### Backend Requirements
- Java 17 or higher
- Maven 3.6+
- Oracle XE 21c or higher
- 8GB RAM minimum
- 10GB free disk space

### Frontend Requirements
- Node.js 18+ 
- npm 8+

## Database Setup

### 1. Install Oracle XE
1. Download Oracle XE 21c from Oracle website
2. Install with default settings
3. Set system password during installation

### 2. Create Database User
```sql
-- Connect as SYSTEM user
sqlplus system/your_password@localhost:1521/XE

-- Create application user (Note: C## prefix required for Oracle 12c+)
CREATE USER C##LOAN_APP IDENTIFIED BY password;
GRANT CONNECT, RESOURCE, CREATE VIEW, CREATE SEQUENCE TO C##LOAN_APP;
GRANT UNLIMITED TABLESPACE TO C##LOAN_APP;

-- Connect as application user
CONNECT C##LOAN_APP/password@localhost:1521/XE
```

### 3. Run Database Scripts
```bash
# Navigate to database directory
cd database/

# Run setup script
sqlplus C##LOAN_APP/password@localhost:1521/XE @setup.sql

# Run sample data (optional)
sqlplus C##LOAN_APP/password@localhost:1521/XE @sample_data.sql
```

## Backend Deployment

### 1. Configure Database Connection
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
spring.datasource.username=C##LOAN_APP
spring.datasource.password=password
```

### 2. Build and Run
```bash
cd backend/

# Build the application
mvn clean package

# Run the application
mvn spring-boot:run
./mvnw spring-boot:run

# Or run the JAR file
java -jar target/loan-origination-backend-0.0.1-SNAPSHOT.jar
```

The backend will start on `http://localhost:8080`

## Frontend Deployment

### 1. Install Dependencies
```bash
cd frontend/
npm install
```

### 2. Configure API Base URL
Edit `frontend/src/services/api.js` if needed:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

### 3. Build and Run
```bash
# Development mode
npm run dev

# Production build
npm run build
npm run preview
```

The frontend will start on `http://localhost:5173`

## Production Deployment

### Backend (Spring Boot)
1. Build JAR file: `mvn clean package`
2. Deploy JAR to server
3. Configure production database
4. Set environment variables:
   ```bash
   export SPRING_PROFILES_ACTIVE=production
   export DB_URL=jdbc:oracle:thin:@prod-db:1521:XE
   export DB_USERNAME=C##LOAN_APP
   export DB_PASSWORD=secure_password
   export JWT_SECRET=your_secure_jwt_secret
   ```
5. Run with: `java -jar loan-origination-backend.jar`

### Frontend (React)
1. Build production bundle: `npm run build`
2. Deploy `dist/` folder to web server (Apache/Nginx)
3. Configure reverse proxy for API calls

### Sample Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        root /path/to/frontend/dist;
        try_files $uri $uri/ /index.html;
    }
    
    location /api/ {
        proxy_pass http://localhost:8080/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Default Login Credentials

After running sample_data.sql:

### Loan Applicant
- Email: `john.doe@example.com`
- Password: `password`

### Maker
- Email: `jane.smith@example.com`
- Password: `password`

### Checker
- Email: `bob.johnson@example.com`
- Password: `password`

## File Upload Configuration

Create uploads directory:
```bash
mkdir -p uploads/documents
chmod 755 uploads/documents
```

## Security Considerations

1. Change default passwords
2. Use HTTPS in production
3. Configure CORS properly
4. Set strong JWT secret
5. Enable database connection pooling
6. Configure file upload limits
7. Implement rate limiting

## Monitoring

### Health Check Endpoints
- Backend: `http://localhost:8080/actuator/health`
- Database connectivity test available through application

### Logs
- Backend logs: `logs/application.log`
- Check for database connection issues
- Monitor file upload errors

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Verify Oracle XE is running
   - Check connection string
   - Ensure user has proper permissions

2. **File Upload Issues**
   - Check uploads directory permissions
   - Verify file size limits
   - Check disk space

3. **CORS Errors**
   - Verify frontend URL in CORS configuration
   - Check API base URL in frontend

4. **JWT Token Issues**
   - Verify JWT secret configuration
   - Check token expiration settings

### Database Queries for Debugging
```sql
-- Check application status distribution
SELECT STATUS, COUNT(*) FROM LOAN_APPLICATIONS GROUP BY STATUS;

-- Check user roles
SELECT ROLE, COUNT(*) FROM USERS GROUP BY ROLE;

-- Recent application activity
SELECT * FROM APPLICATION_HISTORY ORDER BY ACTION_TIMESTAMP DESC;
```

## Performance Optimization

1. Enable database connection pooling
2. Configure JVM heap size: `-Xmx2g -Xms1g`
3. Enable gzip compression
4. Use CDN for static assets
5. Implement database indexing (already included in setup.sql)

## Backup Strategy

### Database Backup
```bash
# Export schema
expdp loan_app/password@localhost:1521/XE schemas=loan_app directory=DATA_PUMP_DIR dumpfile=loan_app_backup.dmp

# Import schema
impdp loan_app/password@localhost:1521/XE schemas=loan_app directory=DATA_PUMP_DIR dumpfile=loan_app_backup.dmp
```

### File Backup
- Backup `uploads/` directory regularly
- Consider cloud storage integration for documents
