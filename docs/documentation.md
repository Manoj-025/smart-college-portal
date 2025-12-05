# Smart College Portal — Documentation

**Author:** Student Name  
**Date:** 2023-10-27  

## 1. Abstract
The Smart College Portal is a web-based application designed to bridge the communication gap between students and administration. It digitizes traditional processes like notice boards, assignment submissions, attendance tracking, and marks distribution.

## 2. Introduction
In many institutions, information dissemination is manual and inefficient. This project aims to centralize academic operations into a single simple interface.

## 3. System Requirements
- **Hardware:** Any standard PC or Laptop with Internet connection.
- **Software:** 
  - Node.js Runtime
  - Web Browser (Chrome/Edge)
  - Code Editor (VS Code)

## 4. System Modules
### Admin Module
- Login securely.
- Post Notices for all students.
- Upload Assignments with reference links.
- Mark Daily Attendance (Present/Absent).
- Upload Internal Marks.

### Student Module
- Login securely.
- View Notices in real-time.
- View Assignments and due dates.
- Check Attendance percentage.
- View Internal Assessment results.

## 5. Technology Stack
- **Frontend:** React.js, Tailwind CSS
- **Backend (Reference):** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** Custom simple auth (No JWT)

## 6. Installation & Execution
1. Open terminal in project folder.
2. Run `npm install` to install dependencies.
3. Run `npm start` to launch the application.
4. The application handles data using LocalStorage simulation for instant setup, but can be connected to the Node.js backend provided in `backend_reference/`.

## 7. Future Enhancements
- Integration of Payment Gateway for fees.
- SMS/Email notifications.
- Faculty module separate from Admin.
- Graph-based performance analysis.

## 8. Conclusion
The Smart College Portal successfully demonstrates a functional prototype of a college management ERP. It meets the primary objectives of digitizing attendance and marks management while keeping the user interface simple and accessible.
