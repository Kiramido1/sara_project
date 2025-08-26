# 🧪 Test Accounts for Sara Application

## 📋 Available Test Users

### 1. Admin User
- **Email**: `admin@example.com`
- **Password**: `Admin@123`
- **Role**: `admin`
- **Description**: Full system administrator with all permissions

### 2. Store Owner
- **Email**: `store@example.com`
- **Password**: `Store@123`
- **Role**: `store_owner`
- **Description**: Store owner with store management permissions

### 3. Agent User
- **Email**: `agent@example.com`
- **Password**: `Agent@123`
- **Role**: `agent`
- **Description**: Customer service agent with limited permissions

### 4. Test User
- **Email**: `test@example.com`
- **Password**: `Test@123`
- **Role**: `store_owner`
- **Description**: Additional test account for store owner role

## 🚀 How to Test

### Backend API Testing
```bash
# Test login with admin user
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin@123"}'

# Test login with store owner
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"store@example.com","password":"Store@123"}'
```

### Frontend Testing
1. Open http://localhost:5173 in your browser
2. Navigate to the login page
3. Use any of the test accounts above
4. Verify that login works and user data is displayed correctly

## 🔍 Database Verification

All users are stored in MongoDB with the following fields:
- `firstName`, `lastName`
- `email` (unique)
- `phone` (unique)
- `role` (admin, store_owner, agent)
- `isActive` (true)
- `isEmailVerified` (true)
- `passwordHash` (bcrypt encrypted)

## 📊 Current Status

✅ **Backend API**: Running on port 5000  
✅ **Frontend**: Running on port 5173  
✅ **MongoDB**: Connected and operational  
✅ **User Authentication**: Working for all test accounts  
✅ **Database Storage**: All users properly stored and retrievable  

## 🛠️ Scripts Available

- `npm run seed` - Create test users
- `npm run dev` - Start development servers
- `npx tsx scripts/verify-users.ts` - Verify users in database
- `npx tsx scripts/reset-users.ts` - Reset all users

## 🔐 Security Notes

- All passwords are hashed using bcrypt with 12 salt rounds
- JWT tokens are used for authentication
- Rate limiting is implemented for login attempts
- Account locking after 5 failed attempts
- HTTP-only cookies for secure token storage
