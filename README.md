# 🏋️ BMI Tracker App

A full-stack web application to calculate, track, and manage your Body Mass Index (BMI) with user authentication.

---

## 📌 Features

- 🔐 User registration and login with JWT authentication
- 💪 BMI calculation with instant category feedback (Underweight, Normal, Overweight, Obese)
- 📊 BMI history tracking per user
- 🔒 Password strength indicator
- 📱 Responsive UI built with React

---

## 🛠️ Tech Stack

### Frontend
- React.js (Create React App)
- React Router DOM
- Context API (Auth state management)
- CSS (custom styling)

### Backend
- Node.js + Express.js
- MySQL (with `mysql2`)
- bcryptjs (password hashing)
- JSON Web Tokens (JWT)
- dotenv

---

## 📁 Project Structure

```
bmi_app-main/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── BMIcalculator/
│       │   │   ├── BMIcalculator.jsx
│       │   │   └── BMIcalculator.css
│       │   ├── Login/
│       │   │   ├── Login.jsx
│       │   │   └── Login.css
│       │   ├── Signup/
│       │   │   ├── Signup.jsx
│       │   │   └── Signup.css
│       │   └── ResultPage/
│       │       ├── ResultPage.jsx
│       │       └── ResultPage.css
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── utils/
│       │   └── calculations.js
│       ├── App.js
│       └── index.js
└── backend/
    ├── config/
    │   └── database.js
    ├── controllers/
    │   └── bmicontroller.js
    ├── middleware/
    │   └── auth.js
    ├── models/
    │   └── BMI.js
    ├── routes/
    │   └── bmi.js
    └── server.js
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v14+)
- MySQL

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/bmi-tracker.git
cd bmi-tracker
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=bmi_db
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

### 3. Database Setup

Run the following SQL to create the required tables:
```sql
CREATE DATABASE bmi_db;

USE bmi_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bmi_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  weight_kg FLOAT NOT NULL,
  height_cm FLOAT NOT NULL,
  bmi_value FLOAT NOT NULL,
  category VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### 4. Start the Backend
```bash
node server.js
# Server running on http://localhost:5000
```

### 5. Frontend Setup
```bash
cd frontend
npm install
npm start
# App running on http://localhost:3000
```

---

## 🔗 API Endpoints

| Method | Endpoint           | Auth Required | Description          |
|--------|--------------------|---------------|----------------------|
| POST   | `/api/register`    | ❌            | Register a new user  |
| POST   | `/api/login`       | ❌            | Login and get token  |
| POST   | `/api/calculate`   | ✅            | Calculate & save BMI |
| GET    | `/api/history`     | ✅            | Get BMI history      |

---

## 🧮 BMI Categories

| BMI Range     | Category     |
|---------------|--------------|
| Below 18.5    | Underweight  |
| 18.5 – 24.9   | Normal       |
| 25.0 – 29.9   | Overweight   |
| 30.0 and above| Obese        |

---

## 🐛 Known Issue & Fix

**"Signup failed" error** — caused by a field name mismatch between frontend and backend.

The frontend sends `name`, but the backend expects `username`. Fix it in `AuthContext.jsx`:

```js
// ❌ Wrong
body: JSON.stringify({ name, email, password })

// ✅ Correct
body: JSON.stringify({ username: name, email, password })
```

---

## 🚀 Future Improvements

- [ ] BMI history chart/graph
- [ ] Profile page with avatar
- [ ] Email verification on signup
- [ ] Mobile app version

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

## 👨‍💻 Built By

**Niranjana and Thivya**


