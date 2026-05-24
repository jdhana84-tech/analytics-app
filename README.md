# EduInsight – Student Performance Analytics Platform

## 📘 Overview

EduInsight is a modern full-stack Student Performance Analytics Platform built using the MERN stack.
The platform helps educational institutions manage students, teachers, attendance, marks, assignments, and academic analytics through an interactive dashboard system.

The application provides role-based access for:

* Students
* Teachers
* Administrators

It includes analytics dashboards, charts, authentication, CSV/Excel uploads, responsive UI, and real-time academic insights.

---

# ✨ Features

## 🔐 Authentication & Authorization

* JWT Authentication
* Secure Login/Register
* Password hashing using bcryptjs
* Role-Based Access Control (RBAC)
* Protected Routes

---

## 👨‍🎓 Student Features

* View attendance percentage
* View subject-wise marks
* Performance analytics dashboard
* Profile management
* Assignment tracking

---

## 👨‍🏫 Teacher Features

* Add/update student marks
* Manage attendance
* Upload CSV/Excel student data
* Create assignments
* Class performance analytics

---

## 👨‍💼 Admin Features

* Manage students
* Manage teachers
* Promote users to teacher/admin
* Overall institutional analytics
* Dashboard management

---

## 📊 Analytics Dashboard

* Attendance analytics
* Pass/fail ratio
* Subject performance charts
* Student ranking system
* Monthly performance trends
* Top performer tracking

Charts built using:

* Bar Charts
* Pie Charts
* Line Charts
* Area Charts

---

## 📁 Data Management

* CSV Upload
* Excel Upload
* Real-time analytics updates
* Duplicate record prevention
* Search & filtering
* Pagination

---

## 🎨 UI/UX Features

* Modern SaaS Dashboard
* Responsive Design
* Dark/Light Mode
* Sidebar Navigation
* Glassmorphism Effects
* Smooth Animations
* Loading Skeletons
* Toast Notifications

---

# 🛠️ Tech Stack

## Frontend

* [React](https://react.dev?utm_source=chatgpt.com)
* [Vite](https://vitejs.dev?utm_source=chatgpt.com)
* [Tailwind CSS](https://tailwindcss.com?utm_source=chatgpt.com)
* [Axios](https://axios-http.com?utm_source=chatgpt.com)
* [Recharts](https://recharts.org?utm_source=chatgpt.com)
* [Framer Motion](https://www.framer.com/motion/?utm_source=chatgpt.com)

---

## Backend

* [Node.js](https://nodejs.org?utm_source=chatgpt.com)
* [Express.js](https://expressjs.com?utm_source=chatgpt.com)
* [MongoDB](https://www.mongodb.com?utm_source=chatgpt.com)
* [Mongoose](https://mongoosejs.com?utm_source=chatgpt.com)
* [JWT](https://jwt.io?utm_source=chatgpt.com)
* [bcryptjs](https://www.npmjs.com/package/bcryptjs?utm_source=chatgpt.com)

---

# 📂 Project Structure

```bash
EduInsight/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── routes/
│   │   ├── context/
│   │   ├── services/
│   │   ├── charts/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── App.jsx
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   ├── config/
│   ├── uploads/
│   ├── utils/
│   ├── server.js
│   └── .env
│
└── README.md
```

---

# 🚀 Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone <repository-url>
cd EduInsight
```

---

# 2️⃣ Install Frontend Dependencies

```bash
cd client
npm install
```

---

# 3️⃣ Install Backend Dependencies

```bash
cd ../server
npm install
```

---

# ⚙️ Environment Variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000

MONGO_URI=mongodb://studentanalytics:student%40analytics@ac-2o02nal-shard-00-00.o11y8q8.mongodb.net:27017,ac-2o02nal-shard-00-01.o11y8q8.mongodb.net:27017,ac-2o02nal-shard-00-02.o11y8q8.mongodb.net:27017/?ssl=true&replicaSet=atlas-csgfjt-shard-0&authSource=admin&appName=Cluster0

JWT_SECRET=eduinsight_super_secure_jwt_secret_2026

JWT_EXPIRE=7d

CLIENT_URL=http://localhost:5173
```

---

# ▶️ Run Backend

```bash
cd server
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# ▶️ Run Frontend

```bash
cd client
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# 🔑 Authentication Flow

```text
Register/Login
      ↓
JWT Token Generated
      ↓
Token Stored in LocalStorage
      ↓
Protected API Access
      ↓
Role-Based Dashboard Access
```

---

# 📊 Analytics Modules

* Attendance Analytics
* Subject Performance Analytics
* Student Ranking System
* Pass/Fail Analysis
* Monthly Trend Analysis
* Top Performer Tracking

---

# 📤 CSV/Excel Upload

Supported formats:

* `.csv`
* `.xlsx`

Features:

* Bulk student import
* Validation checks
* Duplicate prevention
* Automatic analytics updates

---

# 🔒 Security Features

* JWT Authentication
* Password Hashing
* Protected Routes
* Role-Based Authorization
* Secure API Access
* Environment Variables

---

# 📱 Responsive Design

The application is fully responsive across:

* Mobile Devices
* Tablets
* Desktop Screens

---

# 🎯 Future Improvements

* Email Notifications
* AI-Based Performance Prediction
* Real-Time Notifications
* Export Reports as PDF
* Attendance QR System
* Cloud File Storage

---

# 📸 Screenshots

Add screenshots here:

```bash
/screenshots
```

Recommended screenshots:

* Landing Page
* Login Page
* Dashboard
* Analytics Charts
* Admin Panel
* Student Dashboard

---

# 👨‍💻 Author

Developed as a full-stack analytics platform project using the MERN stack.

---

# 📄 License

This project is licensed under the MIT Licence

⭐ Project Highlights

✅ Full MERN Stack Application
✅ JWT Authentication
✅ Role-Based Access Control
✅ Analytics Dashboard
✅ CSV/Excel Upload
✅ Modern SaaS UI
✅ Responsive Design
✅ Internship-Ready Project
✅ Professional Folder Structure
✅ Real-World Features
