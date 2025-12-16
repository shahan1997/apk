# API Reference Documentation

Complete reference for all API endpoints in the RecruitFlow Applicant Tracking System.

## Base URL

**Development**: `http://localhost:3000/api`  
**Production**: `https://your-app.vercel.app/api`

---

## Authentication

All API endpoints except `/api/auth/signup` and `/api/auth/login` require authentication via JWT token stored in HTTP-only cookie.

### Authentication Header
```
Cookie: token=eyJhbGciOiJIUzI1NiIs...
```

The cookie is automatically sent by the browser after successful login.

---

## Endpoints

### Authentication Endpoints

#### Sign Up

Create a new recruiter account.

**Endpoint**: `POST /api/auth/signup`  
**Authentication**: Not required

**Request Body**:
```json
{
  "email": "recruiter@example.com",
  "password": "SecurePass123!",
  "name": "John Doe",
  "company": "TechCorp Inc.",  // Optional
  "role": "Senior Recruiter"    // Optional
}
```

**Success Response** (201 Created):
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "recruiter@example.com",
    "name": "John Doe",
    "company": "TechCorp Inc.",
    "role": "Senior Recruiter"
  }
}
```

**Error Responses**:

400 Bad Request - Invalid input:
```json
{
  "error": "Email and password are required"
}
```

409 Conflict - Email already exists:
```json
{
  "error": "Email already exists"
}
```

500 Internal Server Error:
```json
{
  "error": "Failed to create account"
}
```

---

#### Login

Authenticate and receive session cookie.

**Endpoint**: `POST /api/auth/login`  
**Authentication**: Not required

**Request Body**:
```json
{
  "email": "recruiter@example.com",
  "password": "SecurePass123!"
}
```

**Success Response** (200 OK):
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "recruiter@example.com",
    "name": "John Doe",
    "company": "TechCorp Inc.",
    "role": "Senior Recruiter"
  }
}
```

Sets HTTP-only cookie:
```
Set-Cookie: token=eyJhbGc...; HttpOnly; Secure; SameSite=Strict; Max-Age=604800; Path=/
```

**Error Responses**:

401 Unauthorized - Invalid credentials:
```json
{
  "error": "Invalid credentials"
}
```

400 Bad Request:
```json
{
  "error": "Email and password are required"
}
```

---

#### Logout

End session and clear authentication cookie.

**Endpoint**: `POST /api/auth/logout`  
**Authentication**: Not required (but cookie will be cleared if present)

**Success Response** (200 OK):
```json
{
  "message": "Logged out successfully"
}
```

Clears cookie:
```
Set-Cookie: token=; HttpOnly; Secure; SameSite=Strict; Max-Age=0; Path=/
```

---

#### Get Current User

Retrieve authenticated user profile.

**Endpoint**: `GET /api/auth/me`  
**Authentication**: Required

**Success Response** (200 OK):
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "recruiter@example.com",
    "name": "John Doe",
    "company": "TechCorp Inc.",
    "role": "Senior Recruiter",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Responses**:

401 Unauthorized - Not logged in:
```json
{
  "error": "Unauthorized"
}
```

---

### Application Endpoints

#### List Applications

Get all applications for authenticated recruiter.

**Endpoint**: `GET /api/applications`  
**Authentication**: Required

**Query Parameters**:
- `search` (optional): Search by candidate name, email, or position
- `status` (optional): Filter by status (new, reviewing, interview, offer, rejected)
- `sort` (optional): Sort field (appliedDate, candidateName). Default: appliedDate
- `order` (optional): Sort order (asc, desc). Default: desc

**Example Request**:
```
GET /api/applications?search=john&status=reviewing&sort=appliedDate&order=desc
```

**Success Response** (200 OK):
```json
{
  "applications": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "recruiterId": "507f191e810c19729de860ea",
      "candidateName": "John Smith",
      "email": "john.smith@example.com",
      "phone": "+1-555-0123",
      "position": "Senior Frontend Developer",
      "experienceLevel": "senior",
      "status": "reviewing",
      "resumeUrl": "https://example.com/resumes/john-smith.pdf",
      "coverLetter": "I am excited to apply...",
      "skills": ["React", "TypeScript", "Next.js"],
      "appliedDate": "2024-01-15T10:30:00.000Z",
      "notes": "Strong candidate, schedule interview",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-16T14:20:00.000Z"
    },
    // ... more applications
  ]
}
```

**Error Responses**:

401 Unauthorized:
```json
{
  "error": "Unauthorized"
}
```

---

#### Create Application

Add a new candidate application.

**Endpoint**: `POST /api/applications`  
**Authentication**: Required

**Request Body**:
```json
{
  "candidateName": "Jane Doe",
  "email": "jane.doe@example.com",
  "phone": "+1-555-0456",              // Optional
  "position": "Full Stack Developer",
  "experienceLevel": "mid",            // "entry" | "mid" | "senior" | "lead"
  "status": "new",                     // Optional, defaults to "new"
  "resumeUrl": "https://...",          // Optional
  "coverLetter": "I am writing...",    // Optional
  "skills": ["React", "Node.js"],      // Optional
  "appliedDate": "2024-01-20",         // Optional, defaults to today
  "notes": ""                          // Optional
}
```

**Success Response** (201 Created):
```json
{
  "application": {
    "_id": "507f1f77bcf86cd799439012",
    "recruiterId": "507f191e810c19729de860ea",
    "candidateName": "Jane Doe",
    "email": "jane.doe@example.com",
    "phone": "+1-555-0456",
    "position": "Full Stack Developer",
    "experienceLevel": "mid",
    "status": "new",
    "resumeUrl": "https://...",
    "coverLetter": "I am writing...",
    "skills": ["React", "Node.js"],
    "appliedDate": "2024-01-20T00:00:00.000Z",
    "notes": "",
    "createdAt": "2024-01-20T09:15:00.000Z",
    "updatedAt": "2024-01-20T09:15:00.000Z"
  }
}
```

**Error Responses**:

400 Bad Request - Missing required fields:
```json
{
  "error": "Missing required fields: candidateName, email, position, experienceLevel"
}
```

401 Unauthorized:
```json
{
  "error": "Unauthorized"
}
```

---

#### Get Single Application

Retrieve detailed information for one application.

**Endpoint**: `GET /api/applications/[id]`  
**Authentication**: Required

**Example Request**:
```
GET /api/applications/507f1f77bcf86cd799439011
```

**Success Response** (200 OK):
```json
{
  "application": {
    "_id": "507f1f77bcf86cd799439011",
    "recruiterId": "507f191e810c19729de860ea",
    "candidateName": "John Smith",
    "email": "john.smith@example.com",
    "phone": "+1-555-0123",
    "position": "Senior Frontend Developer",
    "experienceLevel": "senior",
    "status": "reviewing",
    "resumeUrl": "https://example.com/resumes/john-smith.pdf",
    "coverLetter": "I am excited to apply...",
    "skills": ["React", "TypeScript", "Next.js"],
    "appliedDate": "2024-01-15T10:30:00.000Z",
    "notes": "Strong candidate, schedule interview",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-16T14:20:00.000Z"
  }
}
```

**Error Responses**:

404 Not Found:
```json
{
  "error": "Application not found"
}
```

401 Unauthorized:
```json
{
  "error": "Unauthorized"
}
```

---

#### Update Application

Update fields of an existing application.

**Endpoint**: `PATCH /api/applications/[id]`  
**Authentication**: Required

**Request Body** (all fields optional):
```json
{
  "status": "interview",
  "notes": "Scheduled interview for next Tuesday at 2pm",
  "phone": "+1-555-9999"
}
```

**Success Response** (200 OK):
```json
{
  "application": {
    "_id": "507f1f77bcf86cd799439011",
    "recruiterId": "507f191e810c19729de860ea",
    "candidateName": "John Smith",
    "email": "john.smith@example.com",
    "phone": "+1-555-9999",
    "position": "Senior Frontend Developer",
    "experienceLevel": "senior",
    "status": "interview",
    "resumeUrl": "https://example.com/resumes/john-smith.pdf",
    "coverLetter": "I am excited to apply...",
    "skills": ["React", "TypeScript", "Next.js"],
    "appliedDate": "2024-01-15T10:30:00.000Z",
    "notes": "Scheduled interview for next Tuesday at 2pm",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-20T11:45:00.000Z"
  }
}
```

**Error Responses**:

404 Not Found:
```json
{
  "error": "Application not found"
}
```

401 Unauthorized:
```json
{
  "error": "Unauthorized"
}
```

---

#### Delete Application

Permanently delete an application.

**Endpoint**: `DELETE /api/applications/[id]`  
**Authentication**: Required

**Example Request**:
```
DELETE /api/applications/507f1f77bcf86cd799439011
```

**Success Response** (200 OK):
```json
{
  "message": "Application deleted successfully"
}
```

**Error Responses**:

404 Not Found:
```json
{
  "error": "Application not found"
}
```

401 Unauthorized:
```json
{
  "error": "Unauthorized"
}
```

---

#### Get Statistics

Get aggregated statistics for dashboard.

**Endpoint**: `GET /api/applications/stats`  
**Authentication**: Required

**Success Response** (200 OK):
```json
{
  "total": 127,
  "new": 23,
  "reviewing": 45,
  "interview": 12,
  "offer": 8,
  "rejected": 39
}
```

**Error Responses**:

401 Unauthorized:
```json
{
  "error": "Unauthorized"
}
```

---

## Data Models

### User Object

```typescript
{
  _id: ObjectId,            // MongoDB ObjectId
  email: string,            // Unique email address
  password: string,         // Bcrypt hashed password
  name: string,             // Full name
  company?: string,         // Company name (optional)
  role?: string,            // Role/title (optional)
  createdAt: Date,          // Account creation timestamp
  updatedAt: Date           // Last update timestamp
}
```

### Application Object

```typescript
{
  _id: ObjectId,                              // MongoDB ObjectId
  recruiterId: ObjectId,                      // Reference to user
  candidateName: string,                      // Full name
  email: string,                              // Contact email
  phone?: string,                             // Contact phone (optional)
  position: string,                           // Job position applied for
  experienceLevel: ExperienceLevel,           // "entry" | "mid" | "senior" | "lead"
  status: ApplicationStatus,                  // "new" | "reviewing" | "interview" | "offer" | "rejected"
  resumeUrl?: string,                         // Link to resume (optional)
  coverLetter?: string,                       // Cover letter text (optional)
  skills?: string[],                          // Array of skills (optional)
  appliedDate: Date,                          // Date candidate applied
  notes?: string,                             // Internal recruiter notes (optional)
  createdAt: Date,                            // Record creation timestamp
  updatedAt: Date                             // Last update timestamp
}
```

### Enums

**ExperienceLevel**:
- `entry` - Entry level / Junior (0-2 years)
- `mid` - Mid level (2-5 years)
- `senior` - Senior level (5-10 years)
- `lead` - Lead / Staff level (10+ years)

**ApplicationStatus**:
- `new` - Newly submitted, not yet reviewed
- `reviewing` - Under review by recruiter
- `interview` - Interview scheduled or in progress
- `offer` - Offer extended to candidate
- `rejected` - Application declined

---

## Error Handling

All endpoints return consistent error responses:

**Error Response Format**:
```json
{
  "error": "Human readable error message"
}
```

**HTTP Status Codes**:
- `200 OK` - Successful GET, PATCH, DELETE
- `201 Created` - Successful POST
- `400 Bad Request` - Invalid input data
- `401 Unauthorized` - Authentication required or invalid
- `404 Not Found` - Resource doesn't exist
- `409 Conflict` - Resource already exists (email)
- `500 Internal Server Error` - Server-side error

---

## Rate Limiting

Currently, there is no rate limiting implemented. In production, consider adding rate limiting to prevent abuse:

**Recommended Limits**:
- Auth endpoints: 5 requests per minute per IP
- Application endpoints: 60 requests per minute per user

---

## Security Considerations

### Authentication
- JWT tokens expire after 7 days
- Tokens stored in HTTP-only cookies (immune to XSS)
- Secure flag set in production (HTTPS only)
- SameSite=Strict prevents CSRF attacks

### Password Security
- Passwords hashed with bcrypt (10 salt rounds)
- Plaintext passwords never stored or logged
- Password strength: minimum 8 characters recommended

### Data Access
- Users can only access their own applications
- recruiterId checked on all queries
- MongoDB ObjectId validation prevents injection

### HTTPS
- Always use HTTPS in production
- Vercel provides automatic HTTPS

---

## Testing with cURL

### Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123!","name":"Test User"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123!"}' \
  -c cookies.txt
```

### Get Applications (with cookie)
```bash
curl http://localhost:3000/api/applications \
  -b cookies.txt
```

### Create Application
```bash
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"candidateName":"John Doe","email":"john@example.com","position":"Developer","experienceLevel":"mid"}'
```

---

## Testing with JavaScript (fetch)

### Login
```javascript
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'Test123!'
  })
})
const data = await response.json()
console.log(data.user)
```

### Get Applications
```javascript
const response = await fetch('/api/applications')
const data = await response.json()
console.log(data.applications)
```

### Create Application
```javascript
const response = await fetch('/api/applications', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    candidateName: 'Jane Smith',
    email: 'jane@example.com',
    position: 'Designer',
    experienceLevel: 'senior',
    skills: ['Figma', 'UI/UX']
  })
})
const data = await response.json()
console.log(data.application)
```

---

This API follows RESTful principles and provides a clean interface for managing recruiters and applications. All responses are JSON-formatted and include appropriate HTTP status codes.
