# 🚀 Advanced React To-Do Application

A scalable and maintainable **Advanced To-Do Application** built using **React + Vite**, implementing modern best practices such as **Context API**, **useReducer**, **React Router**, and **localStorage persistence**.

This project demonstrates structured state management, routing, reusable components, and clean UI design suitable for production-level applications.

---

## 📌 Project Overview

This application allows users to manage tasks efficiently with features like adding, editing, deleting, filtering, and searching tasks. The application persists data using **localStorage** to maintain state across page reloads.

The project follows a scalable folder structure to simulate real-world frontend architecture.

---

## ✨ Features Implemented

### ✅ Core Features

- Add new tasks with title and description
- Edit existing tasks
- Delete tasks individually
- Toggle tasks between completed and pending
- Filter tasks (All / Completed / Pending)
- Search tasks by title

---

### 🧠 State Management

- useReducer for scalable state handling
- Context API for global state sharing
- Clean action-based reducer pattern

---

### 🌐 Routing

- `/` → Home (Task List)
- `/add` → Add Task Page
- `/edit/:id` → Edit Task Page

---

### 💾 Data Persistence

- localStorage integration
- Automatic state saving on updates
- Data retained after page refresh

---

### 🎨 UI & Design

- Responsive layout
- Tailwind CSS styling
- Visual differentiation for completed tasks
- Clean navigation bar

---

## 🏗️ Project Structure

/src
/components
Header.jsx
TodoItem.jsx
TodoList.jsx
/pages
Home.jsx
AddTodo.jsx
EditTodo.jsx
/context
TodoContext.jsx
/utils
storage.js
App.jsx
main.jsx


---

## 🏛 Architecture Breakdown

- **Components** → Reusable UI elements  
- **Pages** → Route-level screens  
- **Context** → Global state management  
- **Utils** → Storage abstraction layer  
- **App.jsx** → Routing configuration  

---

## 🛠 Tech Stack

- React (Functional Components + Hooks)
- Vite (Fast build tool with HMR)
- React Router DOM
- Tailwind CSS
- Context API + useReducer
- localStorage API

---

## 🚀 Getting Started

## 1️⃣ Clone Repository

git clone https://github.com/your-username/advanced-todo-app.git
cd advanced-todo-app


📄 License

This project is built for academic and learning purposes.

👨‍💻 Author

Arun Bhul
Software Engineering Student
Backend & Full-Stack Enthusiast