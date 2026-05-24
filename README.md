# EduInsight – Student Performance Analytics Platform

EduInsight is a modern MERN-stack application designed for educational institutions to track, analyze, and manage student performance. It features role-based dashboards for Admins, Teachers, and Students, providing tailored insights for each stakeholder.

## 🚀 Features

- **Authentication System**: Secure JWT-based login/register with custom role management.
- **Admin Dashboard**: Overview of institutional statistics, student/teacher counts, and system activity.
- **Teacher Dashboard**: Manage class-wide analytics, identify weak students, and manage gradebooks.
- **Student Dashboard**: Personalized performance tracking, attendance analysis, and upcoming deadlines.
- **Data Analytics**: Interactive charts (Recharts) for visualizing trends and distributions.
- **Responsive UI**: Fully mobile-ready design using Tailwind CSS.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide Icons, Framer Motion, Recharts.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, Bcrypt.js.
- **Deployment**: Configured for Vercel (Frontend), Render (Backend), and MongoDB Atlas.

## 📦 Project Structure

```text
/
├── src/
│   ├── components/    # Reusable UI components
│   ├── controllers/   # Backend business logic
│   ├── middleware/    # JWT and Role-based security
│   ├── models/        # Mongoose data schemas
│   ├── pages/         # Dashboard and Public views
│   ├── routes/        # API endpoint definitions
│   └── services/      # Axios API configuration
├── server.ts          # Main Express application
└── .env.example       # Environment configuration
```

## ⚙️ Setup Instructions

### 1. Fix "ECONNREFUSED" Error (Connection)
This application requires a remote MongoDB database (e.g., MongoDB Atlas). AI Studio does not provide a local database.
1.  **Create a MongoDB Atlas Cluster** (Free Tier).
2.  **Add your IP to the Access List** (Set to `0.0.0.0/0` for the AI Studio preview to connect).
3.  **Copy your Connection String**.
4.  **Open the Secrets Panel** (Settings/Gear Icon in AI Studio).
5.  Add a secret named `MONGODB_URI` and paste your connection string.
6.  Add a secret named `JWT_SECRET` (any secure string).
7.  **Restart the Preview**.

### 2. Seed Initial Data
Once connected:
- Register a new account via the UI.
- Use the seeder via terminal: `npm run seed`.

### 3. Development
- `npm install`
- `npm run dev` (Starts full-stack app)

### 4. Build & Start
- `npm run build`
- `npm start`
