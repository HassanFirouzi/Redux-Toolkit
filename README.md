# ⚙️ Redux Toolkit Basics

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-8A2BE2?logo=redux)
![React Redux](https://img.shields.io/badge/React_Redux-764ABC?logo=redux)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss)

A simple project built to learn and practice **Redux Toolkit**.

The project demonstrates how Redux Toolkit simplifies Redux by reducing boilerplate code and providing a cleaner state management experience.

---

## ✨ Features

- 🔢 Counter example
- 👥 User list management
- 📝 CRUD operations
- ⚡ State management with Redux Toolkit
- 🧩 Multiple Slice structure
- 📦 Centralized Redux Store
- 🔄 Immutable state updates using Immer

---

## 🛠️ Technologies

- React
- Redux Toolkit
- React Redux
- Vite
- Tailwind CSS

---

## 📂 Project Structure

```text
src
│
├── components
│   ├── TaskForm
│   ├── TaskModal
│   ├── TaskTable
│   └── TableRow
│
├── pages
│   ├── Counter
│   ├── CRUD
│   └── User List
│
├── redux
│   ├── slices
│   │   ├── counter-slice.js
│   │   ├── crud-slice.js
│   │   ├── user-slice-create.js
│   │   └── user-slice-update.js
│   │
│   └── store.js
│
├── utils
│
├── App.jsx
└── main.jsx
```

---

# 📚 Redux Toolkit Notes

## What is Redux Toolkit?

Redux Toolkit is the official, recommended way to write Redux logic.

It simplifies Redux development by reducing repetitive code and improving the developer experience.

> **Less code, more productivity.**

---

## Why Redux Toolkit?

Traditional Redux requires creating several separate files and structures.

Typical Redux projects include:

- Action Types
- Action Creators
- Reducers
- Store
- Switch / Case logic
- Immutable state updates

Redux Toolkit simplifies all of these into a much cleaner architecture.

---

## Classic Redux

```text
Store
│
├── Reducers
├── Action Types
├── Action Creators
└── Switch / Case
```

---

## Redux Toolkit

```text
Store
│
└── Slice
```

---

## Slice

A **Slice** combines everything related to a feature into a single file.

Each slice contains:

- Initial State
- Reducers
- Actions
- Action Types

Example:

```javascript
const counterSlice = createSlice({
  name: "counter",

  initialState: {
    value: 0,
  },

  reducers: {
    increment: (state) => {
      state.value++;
    },

    decrement: (state) => {
      state.value--;
    },
  },
});
```

---

## Project Examples

### 🔢 Counter

Practice basic Redux Toolkit state management.

---

### 👥 User List

Manage users using Redux Toolkit state.

---

### 📝 CRUD

Perform Create, Read, Update and Delete operations using Redux Toolkit.

---

## 📚 What I Learned

During this project I practiced:

- Redux Toolkit
- createSlice()
- configureStore()
- React Redux
- Global State Management
- Immutable Updates with Immer
- Feature-based Folder Structure
- Multiple Slice Architecture
- CRUD State Management

---

## 🎯 Purpose

The purpose of this project is to understand how Redux Toolkit simplifies traditional Redux architecture by reducing boilerplate code and organizing state management in a more scalable and maintainable way.

---
