# 📦 Product Management App

A full-stack Product Management web application built using **Node.js, Express, MongoDB, and EJS**, following proper MVC structure. This project implements authentication, session handling, and product management functionalities as per the given requirements.

---

## 🚀 Features

* 🔐 User Authentication (Login using session & Passport)
* 📦 Product Management

  * View all products
  * Edit product details
  * Restriction: **Product Name cannot be modified**
* 🧠 Session handling for user tracking
* 🎨 Styled UI using public assets
* 📁 Clean folder structure (MVC pattern)

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Frontend:** EJS, CSS
* **Authentication:** Passport.js + express-session

---

## 📁 Folder Structure

```
product-app/
│
├── models/        # Mongoose schemas
├── routes/        # Route handlers
├── views/         # EJS templates
├── public/        # Static files (CSS, JS)
├── app.js         # Main server file
├── package.json
└── .gitignore
```

---

## 🧩 Schema Design

### 👤 User Model

* age (Number, required)
* phoneNumber (String, required)
* gender (String, required)

### 📦 Product Model

* productName (String, required, trimmed)
* price (Number, required)
* description (String)
* timestamps (createdAt)

---

## 🔗 Routes

| Route                | Method | Description       |
| -------------------- | ------ | ----------------- |
| `/login`             | GET    | Show login page   |
| `/login`             | POST   | Authenticate user |
| `/products`          | GET    | Show all products |
| `/products/:id/edit` | GET    | Show edit form    |
| `/products/:id/edit` | POST   | Update product    |

---

## ⚠️ Important Constraints

* ❌ `productName` cannot be edited
* ✅ Only `price` and `description` can be updated
* ✅ Proper routing conventions followed

---

## 🔐 Authentication

* Implemented using **Passport.js**
* Session-based authentication
* Logged-in user's name displayed in UI

---

## ▶️ How to Run

1. Install dependencies:

   ```
   npm install
   ```

2. Start MongoDB (Compass or local server)

3. Run the server:

   ```
   node app.js
   ```

4. Open browser:

   ```
   http://localhost:3000/login
   ```

---

## 📌 Notes

* No dummy data included (as per instructions)
* `node_modules` and `package-lock.json` are excluded
* Follows clean and modular coding practices

---

## 🎯 Conclusion

This project demonstrates the implementation of a structured backend application with authentication, session management, and CRUD operations using modern web technologies.

---
