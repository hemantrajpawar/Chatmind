# ChatMind - A Real-Time Chat Platform 🚀

ChatMind is a robust, full-stack real-time chat application built with the MERN stack. It enables users to communicate seamlessly through one-on-one and group chats, featuring real-time updates, secure authentication, and a modern UI.

[![MERN Stack](https://img.shields.io/badge/Stack-MERN-61DAFB?style=flat-square)](https://en.wikipedia.org/wiki/MERN_(software_bundle))
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=flat-square)](https://www.mongodb.com/)
[![Socket.IO](https://img.shields.io/badge/Web%20Sockets-Socket.IO-010101?style=flat-square)](https://socket.io/)
[![Chakra UI](https://img.shields.io/badge/UI%20Framework-Chakra%20UI-319795?style=flat-square)](https://chakra-ui.com/)

---

### 🌟 Features
- **Real-Time Messaging**: Instant delivery using Socket.IO.
- **Authentication**: Secure JWT-based login and signup.
- **Group Chats**: Create, manage, and chat in groups.
- **User Search**: Easily find and connect with other users.
- **Profile Management**: Customize your profile and presence.
- **Cloud Media**: High-quality image handling via Cloudinary.

---

## 📸 Demo
![Demo](./gif/demo.gif)

---

## 🚀 Getting Started

To run ChatMind locally, follow these steps:

### 1. Prerequisites
- **Node.js**: [Download](https://nodejs.org)
- **Git**: [Download](https://git-scm.com/downloads)

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/hemantrajpawar/Chatmind.git

# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory (and `backend/utils` if necessary) with the following:
```env
PORT=5000
DB_LINK=your_mongodb_uri
JWT_SECRET=your_secret_key
JWT_EXPIRE=2d
COOKIE_EXPIRE=2
NODE_ENV=development
CLOUDINARY_NAME=your_name
API_KEY=your_key
API_SECRET=your_secret
```

### 4. Running the App
```bash
# Start backend (from root)
npm start

# Start frontend (from /frontend)
cd frontend
npm start
```

---

## 📂 Folder Structure
- **backend**: Express.js server, Mongoose models, and Socket.IO logic.
- **frontend**: React.js application using Chakra UI and Framer Motion.
- **gif**: Project demonstrations and media assets.

---

## 🛠️ Tech Stack & Packages

### Backend
| Dependency | Purpose |
| :--- | :--- |
| **Express** | Web Framework |
| **Mongoose** | MongoDB Object Modeling |
| **Socket.IO** | Real-time Communication |
| **Cloudinary** | Image Hosting |
| **Bcryptjs** | Password Hashing |
| **JWT** | Secure Authentication |

### Frontend
| Dependency | Purpose |
| :--- | :--- |
| **React** | Core Library |
| **Chakra UI** | Responsive Components |
| **Framer Motion** | Fluid Animations |
| **Axios** | API Requests |
| **Socket.IO-Client** | Client-side Sockets |

---

## 🌐 Deployment
ChatMind is optimized for deployment on platforms like **Render** or **Railway**.
- Ensure `NODE_ENV` is set to `production`.
- The backend automatically serves the frontend build in production mode.

---

## 🤝 Contributing
Contributions are welcome! Please fork the repo and submit a Pull Request.
1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## ✨ Author
**Hemant Pawar**
- GitHub: [@hemantrajpawar](https://github.com/hemantrajpawar)

---
> If you like this project, please give it a ⭐ to show your support!
