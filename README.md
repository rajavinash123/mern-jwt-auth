
Repository Name: mern-auth-system

Description:

🔐 MERN Authentication System | Register, Login, and Protected Routes using JWT.
Backend: Node.js, Express, MongoDB
Frontend: React, TailwindCSS


MERN Stack Authentication System 🚀  
Backend: Express + MongoDB + JWT for user authentication  
Frontend: React + TailwindCSS for Register, Login, and Dashboard pages  
Features: 
- Register users with MongoDB
- Login with JWT authentication
- Protect routes (only logged-in users can access Dashboard)

backend folder structer
auth-system/
│── backend/
│   │── server.js
│   │── .env
│   │── package.json
│   │── config/db.js
│   │── controllers/authController.js
│   │── models/User.js
│   │── routes/authRoutes.js
│   │── middleware/authMiddleware.js

frontend folder 
frontend/
├── src/
    ├── pages/
        ├── Register.jsx
        ├── Login.jsx
        ├── Dashboard.jsx
    ├── App.jsx
    ├── main.jsx

vite setup 
npm create vite@latest .
