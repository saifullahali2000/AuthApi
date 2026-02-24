# 🔐 Serverless Authentication API

Complete JWT-based authentication API built with Vercel serverless functions.

## ✨ Features

- ✅ **Sign In** - User login with JWT token generation
- ✅ **Token Verification** - Validate JWT tokens
- ✅ **Authentication** - Protected routes requiring login
- ✅ **Authorization** - Role-based access control (Admin/User)
- ✅ **Logout** - Token revocation/blacklisting

## 🚀 Quick Deploy

### Option 1: Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Option 2: Local Development

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# API will be available at http://localhost:3000
```

## 📡 API Endpoints

### Base URL
```
Production: https://your-project.vercel.app
Local: http://localhost:3000
```

---

### 1. Sign In (Login)
**POST** `/api/auth/signin`

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "admin@example.com",
      "name": "Admin User",
      "role": "admin"
    }
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 2. Verify Token
**GET** `/api/auth/verify`

**Headers:**
```
Authorization: Bearer <your-jwt-token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Token is valid",
  "data": {
    "user": {
      "id": 1,
      "email": "admin@example.com",
      "name": "Admin User",
      "role": "admin",
      "iat": 1234567890,
      "exp": 1234654290
    }
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "Token has expired"
}
```

---

### 3. Get Profile (Authentication Example)
**GET** `/api/auth/profile`

**Headers:**
```
Authorization: Bearer <your-jwt-token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "admin@example.com",
      "name": "Admin User",
      "role": "admin"
    }
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "No token provided"
}
```

---

### 4. Admin Dashboard (Authorization Example)
**GET** `/api/auth/admin`

**Headers:**
```
Authorization: Bearer <admin-jwt-token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Admin access granted",
  "data": {
    "users": [
      {
        "id": 1,
        "email": "admin@example.com",
        "name": "Admin User",
        "role": "admin",
        "createdAt": "2024-01-01T00:00:00Z"
      },
      {
        "id": 2,
        "email": "user@example.com",
        "name": "Regular User",
        "role": "user",
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "totalUsers": 3
  }
}
```

**Response (Error - 403):**
```json
{
  "success": false,
  "message": "Access denied. Required role: admin"
}
```

---

### 5. Logout
**POST** `/api/auth/logout`

**Headers:**
```
Authorization: Bearer <your-jwt-token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 🧪 Test Credentials

```
Admin User:
Email: admin@example.com
Password: admin123
Role: admin

Regular User:
Email: user@example.com
Password: user123
Role: user

Another User:
Email: john@example.com
Password: user123
Role: user
```

## 📚 Usage Examples

### Using cURL

**Sign In:**
```bash
curl -X POST https://your-api.vercel.app/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

**Verify Token:**
```bash
curl https://your-api.vercel.app/api/auth/verify \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Get Profile:**
```bash
curl https://your-api.vercel.app/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Admin Dashboard:**
```bash
curl https://your-api.vercel.app/api/auth/admin \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE"
```

**Logout:**
```bash
curl -X POST https://your-api.vercel.app/api/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### Using JavaScript (Fetch)

**Sign In:**
```javascript
const response = await fetch('https://your-api.vercel.app/api/auth/signin', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'admin@example.com',
    password: 'admin123'
  })
});

const data = await response.json();
const token = data.data.token;

// Store token
localStorage.setItem('token', token);
```

**Verify Token:**
```javascript
const token = localStorage.getItem('token');

const response = await fetch('https://your-api.vercel.app/api/auth/verify', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

const data = await response.json();
```

**Protected Request (Profile):**
```javascript
const token = localStorage.getItem('token');

const response = await fetch('https://your-api.vercel.app/api/auth/profile', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

const data = await response.json();
```

**Logout:**
```javascript
const token = localStorage.getItem('token');

const response = await fetch('https://your-api.vercel.app/api/auth/logout', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

// Remove token
localStorage.removeItem('token');
```

---

### Using Postman

1. **Sign In:**
   - Method: POST
   - URL: `https://your-api.vercel.app/api/auth/signin`
   - Body (raw JSON):
     ```json
     {
       "email": "admin@example.com",
       "password": "admin123"
     }
     ```
   - Copy the `token` from response

2. **Test Protected Routes:**
   - Method: GET
   - URL: `https://your-api.vercel.app/api/auth/profile`
   - Headers:
     - Key: `Authorization`
     - Value: `Bearer YOUR_TOKEN_HERE`

---

## 🔒 Security Features

### JWT Token
- ✅ 24-hour expiration
- ✅ Signed with secret key
- ✅ Contains user info (id, email, name, role)

### Password Security
- ✅ Hashed using bcryptjs
- ✅ Salted (10 rounds)
- ✅ Never returned in responses

### Token Blacklisting
- ✅ Logout invalidates tokens
- ✅ In-memory blacklist (resets on redeploy)
- ⚠️ For production: Use Redis/DB for persistent blacklist

### CORS
- ✅ Enabled for all origins (`*`)
- ✅ Can be restricted to specific domains

---

## 🏗️ Project Structure

```
auth-api/
├── api/
│   ├── _data.js              # Mock user database
│   └── auth/
│       ├── signin.js         # Login endpoint
│       ├── verify.js         # Token verification
│       ├── profile.js        # Protected route (authentication)
│       ├── admin.js          # Admin-only route (authorization)
│       └── logout.js         # Logout endpoint
├── utils/
│   └── auth.js               # JWT utilities & middleware
├── package.json
├── vercel.json               # Vercel configuration
└── README.md
```

---

## 🔑 Key Concepts

### Authentication vs Authorization

**Authentication** (Who are you?)
- Verifies user identity
- Checks if user is logged in
- Example: `/api/auth/profile` - Any logged-in user can access

**Authorization** (What can you do?)
- Verifies user permissions
- Checks if user has required role
- Example: `/api/auth/admin` - Only admin role can access

---

## 🛠️ Customization

### Adding New Users

Edit `api/_data.js`:

```javascript
// Generate hash for password
const bcrypt = require('bcryptjs');
const hash = await bcrypt.hash('newpassword123', 10);
console.log(hash);

// Add to users array
{
  id: 4,
  email: 'newuser@example.com',
  password: hash,
  name: 'New User',
  role: 'user',
  createdAt: new Date().toISOString()
}
```

### Adding New Roles

1. Update `utils/auth.js` to include new role
2. Use `requireRole(req, ['admin', 'moderator'])` in endpoints

### Change Token Expiry

In `utils/auth.js`:

```javascript
return jwt.sign(payload, JWT_SECRET, {
  expiresIn: '7d' // Change to 7 days
});
```

---

## ⚠️ Important Notes

### In-Memory Limitations
- Token blacklist resets on redeploy
- Users are hardcoded (no persistence)
- For production: Use database (MongoDB, PostgreSQL, Supabase)

### Environment Variables
Set in Vercel dashboard:
```
JWT_SECRET=your-super-secret-key-here
```

---

## 🧪 Testing Workflow

1. **Sign In** → Get token
2. **Verify Token** → Check if valid
3. **Access Profile** → Test authentication
4. **Try Admin** → Test authorization (use admin token)
5. **Logout** → Revoke token
6. **Try Profile Again** → Should fail (401)

---

## 🚀 Production Recommendations

For production use, consider:

1. **Database**: Replace mock data with MongoDB/PostgreSQL
2. **Redis**: For token blacklist persistence
3. **Environment Variables**: Secure JWT secret
4. **Rate Limiting**: Prevent brute force attacks
5. **Password Reset**: Email-based password recovery
6. **Email Verification**: Verify user emails on signup
7. **Refresh Tokens**: Long-lived refresh tokens
8. **HTTPS Only**: Enforce secure connections

---

## 📄 License

MIT License - Free to use and modify!

---

**Happy Coding! 🔐**
