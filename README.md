# Node.js Express Authentication API with Supabase

This is a complete authentication API built with Node.js, Express, and Supabase. It provides secure user registration, login, logout, token refresh, and profile management endpoints.

## Features

- ✅ User Registration (Signup)
- ✅ User Authentication (Login) 
- ✅ Secure Logout
- ✅ Comprehensive Error Logging
- ✅ **Joi Schema Validation** - Robust input validation with detailed error messages
- ✅ **Request Sanitization** - Automatic removal of unknown fields
- ✅ **Authorization Middleware** - Token validation for protected routes
- ✅ Supabase Integration

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A Supabase project (create one at [https://supabase.com](https://supabase.com))

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

**Dependencies include:**
- `express` - Web framework
- `@supabase/supabase-js` - Supabase client
- `joi` - Schema validation
- `dotenv` - Environment variables
- `nodemon` - Development server

### 2. Configure Supabase

1. Go to [https://supabase.com](https://supabase.com) and create a new project
2. Go to Settings > API in your Supabase dashboard
3. Copy your **Project URL** and **anon/public key** (not the service role key)

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Supabase Configuration
SUPABASE_URL=your_supabase_project_url_here
SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Server Configuration
PORT=3000
NODE_ENV=development
```

**Important:** Replace the placeholder values with your actual Supabase credentials.

### 4. Start the Server

```bash
npm start
```

The server will start on `http://localhost:3000` (or the PORT specified in your environment).

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Health Check
```http
GET /
```

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-09-16T10:30:00.000Z"
}
```

### Authentication Endpoints

#### 1. User Registration
```http
POST /auth/signup
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "user": {
      "id": "uuid-string",
      "email": "user@example.com",
      "name": "John Doe",
      "created_at": "2025-09-16T10:30:00.000Z"
    }
  }
}
```

#### 2. User Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid-string",
      "email": "user@example.com",
      "name": "John Doe",
      "last_sign_in": "2025-09-16T10:30:00.000Z"
    },
    "session": {
      "access_token": "jwt-token-here",
      "refresh_token": "refresh-token-here",
      "expires_at": 1726488600,
      "token_type": "bearer"
    }
  }
}
```

#### 3. User Logout
```http
POST /auth/logout
```

**Headers:**
```
Authorization: Bearer your-access-token
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

## Error Responses

All endpoints return error responses in the following format:

```json
{
  "success": false,
  "message": "Error description"
}
```

### Common Error Status Codes:
- `400`: Bad Request (validation errors, missing fields)
- `401`: Unauthorized (invalid credentials, expired tokens)
- `409`: Conflict (user already exists)
- `500`: Internal Server Error

### Validation Error Format:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    },
    {
      "field": "password",
      "message": "Password must be at least 6 characters long"
    }
  ]
}
```

## Validation Rules (Joi Schema)

The API uses **Joi** for comprehensive request validation with the following rules:

### Signup Validation
- **Email**: 
  - Required field
  - Must be valid email format (e.g., user@domain.com)
  - Minimum 2 domain segments required
- **Password**: 
  - Required field
  - Minimum 6 characters
  - Maximum 128 characters
  - Cannot be empty
- **Name**: 
  - Optional field
  - If provided: 1-100 characters, automatically trimmed
  - Can be empty string

### Login Validation
- **Email**: 
  - Required field
  - Must be valid email format
- **Password**: 
  - Required field
  - Cannot be empty
  - Maximum 128 characters



### Authorization Header Validation
- Must be present for protected routes
- Must follow format: `Bearer <token>`
- Token must be at least 10 characters

### Validation Features
- **Detailed Error Messages**: Field-specific validation errors
- **Multiple Error Reporting**: All validation errors returned at once
- **Automatic Sanitization**: Unknown fields automatically removed
- **Type Coercion**: Automatic string trimming where applicable

## Security Features

- **Supabase Authentication**: Passwords securely handled by Supabase
- **JWT Tokens**: Access tokens with automatic expiration
- **Joi Schema Validation**: Comprehensive input validation and sanitization
- **Request Sanitization**: Automatic removal of unknown/malicious fields
- **Authorization Middleware**: Token validation for protected endpoints
- **Comprehensive Error Logging**: Detailed logging for debugging and monitoring
- **Environment Variable Protection**: Sensitive credentials stored securely

## Testing the API

You can test the API using tools like:
- Postman
- cURL
- Thunder Client (VS Code extension)
- Or any HTTP client

### Example cURL Commands:

**Signup:**
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Logout:**
```bash
curl -X POST http://localhost:3000/auth/logout \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

**Test Validation (Invalid Data):**
```bash
# This will return validation errors
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"invalid-email","password":"123"}'
```



## Project Structure

```
Poc_node js/
├── config/
│   └── supabase.js          # Supabase configuration
├── middleware/
│   └── validation.js        # Joi validation middleware
├── router/
│   └── auth.js              # Authentication routes
├── index.js                 # Main server file
├── package.json             # Dependencies and scripts

├── .env                     # Environment variables (create this)
└── README.md               # This file
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SUPABASE_URL` | Your Supabase project URL | Yes |
| `SUPABASE_ANON_KEY` | Your Supabase anon/public key | Yes |
| `PORT` | Server port (default: 3000) | No |
| `NODE_ENV` | Environment (development/production) | No |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:
1. Check the console logs for detailed error messages
2. Verify your Supabase configuration
3. Ensure all environment variables are set correctly
4. Check that your Supabase project is active and accessible

## Next Steps

- Add email verification flow
- Implement password reset functionality
- Add role-based access control
- Implement rate limiting
- Add unit and integration tests
- Set up CI/CD pipeline 