


## 📁 File Name: `models/PendingStudent.js`
**📌 Path:** `backend/models/PendingStudent.js`
**🧾 Full Code:**
```javascript
const mongoose = require('mongoose');

const PendingStudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true }, // Ideally hashed in real app
  course: { type: String, required: true },
  year: { type: String, required: true },
  roll: { type: String, required: true },
  requestedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PendingStudent', PendingStudentSchema);
```

---

## 📁 File Name: `controllers/pendingStudentController.js`
**📌 Path:** `backend/controllers/pendingStudentController.js`
**🧾 Full Code:**
```javascript
const PendingStudent = require('../models/PendingStudent');
const User = require('../models/User'); // Your existing User model

// 1. Register a new student (Pending State)
exports.registerStudent = async (req, res) => {
  const { name, email, phone, password, course, year, roll } = req.body;
  
  try {
    // Check if user already exists in main Users or Pending
    const existingUser = await User.findOne({ email });
    const existingPending = await PendingStudent.findOne({ email });
    
    if (existingUser || existingPending) {
      return res.status(400).json({ success: false, message: 'Email already registered or pending approval.' });
    }

    const newPending = new PendingStudent({
      name, email, phone, password, course, year, roll
    });

    await newPending.save();
    res.json({ success: true, message: 'Registration successful! Wait for admin approval.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// 2. Get all pending students (Admin Only)
exports.getPendingStudents = async (req, res) => {
  try {
    const students = await PendingStudent.find().sort({ requestedAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// 3. Approve a student
exports.approveStudent = async (req, res) => {
  try {
    const pendingStudent = await PendingStudent.findById(req.params.id);
    if (!pendingStudent) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    // Create real User
    const newUser = new User({
      name: pendingStudent.name,
      email: pendingStudent.email,
      password: pendingStudent.password, // Ensure this is hashed if using bcrypt
      role: 'student',
      // Add extra profile fields to User schema if needed
      phone: pendingStudent.phone,
      course: pendingStudent.course,
      year: pendingStudent.year,
      roll: pendingStudent.roll
    });

    await newUser.save();
    
    // Remove from Pending
    await PendingStudent.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Student Approved Successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// 4. Reject a student
exports.rejectStudent = async (req, res) => {
  try {
    await PendingStudent.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Student Rejected' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
```

---

## 📁 File Name: `routes/pendingStudentRoutes.js`
**📌 Path:** `backend/routes/pendingStudentRoutes.js`
**🧾 Full Code:**
```javascript
const express = require('express');
const router = express.Router();
const controller = require('../controllers/pendingStudentController');

// Public route
router.post('/register', controller.registerStudent);

// Admin protected routes (Assuming you have an 'auth' middleware)
// router.use(authMiddleware); 
router.get('/pending', controller.getPendingStudents);
router.post('/approve/:id', controller.approveStudent);
router.delete('/reject/:id', controller.rejectStudent);

module.exports = router;
```

---

## 🔧 PATCH UPDATE: `server.js`

Add the following lines to your main `server.js` or `app.js` file:

```javascript
// ... existing imports
const pendingStudentRoutes = require('./routes/pendingStudentRoutes');

// ... existing middleware

// 📌 Add this Route
app.use('/api/students', pendingStudentRoutes);

// ... existing server listener
```
