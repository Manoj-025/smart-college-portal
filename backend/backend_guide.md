# Backend Implementation Guide

Since this is a client-side simulated app for immediate testing, here is the **ACTUAL** Node.js code you requested. You can copy these files to a `backend/` folder to build the real API.

## 1. Folder Structure
```
backend/
├── server.js
├── models/
│   ├── User.js
│   ├── Notice.js
│   ├── Assignment.js
│   └── Attendance.js
└── routes/
    ├── authRoutes.js
    └── ...
```

## 2. server.js
```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
// Add other routes similarly...

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

## 3. models/User.js
```javascript
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Storing plain text as requested (NOT SECURE for production)
  role: { type: String, enum: ['admin', 'student'], default: 'student' }
});

module.exports = mongoose.model('User', UserSchema);
```

## 4. routes/authRoutes.js
```javascript
const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    // Simple direct check as requested
    const user = await User.findOne({ email, password });
    if (!user) return res.json({ success: false, message: 'Invalid credentials' });
    
    res.json({ 
      success: true, 
      user: { id: user._id, name: user.name, role: user.role, email: user.email } 
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
```

## 5. Connecting Frontend to Real Backend
In `services/mockBackend.ts`, replace the localStorage logic with `fetch` calls:

```typescript
export const loginAPI = async (email, password) => {
  const res = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return await res.json();
};
```
