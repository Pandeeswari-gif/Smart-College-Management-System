# Smart College Management System

A full-stack web application designed to simplify and digitalize college administration. The system provides centralized management of departments, staff, students, and parents through a user-friendly dashboard.

## 🚀 Features

- **User Authentication:** Secure registration and login using JWT authentication.
- **Department Management:** Add, view, and manage college departments.
- **Staff Management:** Maintain staff information and records.
- **Student Management:** Manage student details and academic records.
- **Parent Management:** Maintain parent information.
- **Dashboard:** Access management modules from one interface.
- **Database Integration:** Store and manage application data using MongoDB.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- CSS
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## 📁 Project Structure

```text
Smart-College-Management-System/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── App.js
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Pandeeswari-gif/Smart-College-Management-System.git
cd Smart-College-Management-System
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5001`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Database credentials and environment variables are excluded from version control.

## 👩‍💻 Developer
