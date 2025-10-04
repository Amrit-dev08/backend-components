# Backend Auth Component

A simple, reusable **Node.js backend authentication component** with JWT-based login, signup, and profile management.  
This component is modular and ready to be integrated into any Express-based backend project.

---

## Features

- User **Signup** with hashed passwords (bcrypt)
- User **Login** with JWT token generation
- **Profile route** to fetch authenticated user info
- **JWT middleware** for route protection
- Fully configurable **JWT secret & expiration** via `.env`
- Compatible with **MongoDB**
- Easy plug-and-play as a component

---

## Folder Structure

```
components/
└─ auth/
   ├─ authController.js    # Handles signup, login, profile
   ├─ authMiddleware.js    # JWT verification middleware
   ├─ authModel.js         # User Mongoose model
   ├─ authRoutes.js        # Express routes for auth
   └─ index.js             # Exports auth routes as a component
index.js                   # Main entry point of your project
.env                       # Environment variables
```

---

## Installation

1. Clone the project or copy the `components/auth` folder into your project.  
2. Install dependencies:

```bash
npm install express mongoose bcrypt jsonwebtoken cors dotenv
```

3. Create a `.env` file in the root directory:

```env
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=1d
MONGO_URI=mongodb://127.0.0.1:27017/simple-auth
```

---

## Usage

### 1. Import and use in your Express app:

```javascript
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authComponent = require("./components/auth");

const app = express();
app.use(express.json());

// Enable CORS for frontend
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/simple-auth", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Use the auth component
app.use("/auth", authComponent());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### 2. Available Routes

| Method | Endpoint         | Description                  | Protected |
|--------|------------------|------------------------------|-----------|
| POST   | /auth/signup     | Signup new user              | ❌        |
| POST   | /auth/login      | Login user, returns JWT      | ❌        |
| GET    | /auth/profile    | Get logged-in user info      | ✅        |

---

## Example Requests (Using Axios)

### Signup

```javascript
axios.post("http://localhost:3000/auth/signup", {
  name: "Amrit",
  email: "amrit@example.com",
  password: "password123"
});
```

### Login

```javascript
const res = await axios.post("http://localhost:3000/auth/login", {
  email: "amrit@example.com",
  password: "password123"
});

const token = res.data.token; // save this for future requests
```

### Get Profile

```javascript
axios.get("http://localhost:3000/auth/profile", {
  headers: { Authorization: `Bearer ${token}` }
});
```

---

## Notes

- Passwords are hashed using **bcrypt** before storing in the database.
- JWT tokens are signed using `JWT_SECRET` from `.env`.
- Profile route and other protected routes must include the JWT token in the `Authorization` header.
- Easy to integrate into any Express project: just import `authComponent` and mount it on `/auth` (or any route you want).

---

## License

MIT License