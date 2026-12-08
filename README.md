# Todo List – MERN Stack

A simple Todo List web application built using the MERN stack. It allows users to add, view, and delete tasks.

## Features

- Add new tasks
- View saved tasks
- Delete tasks
- Mark tasks as completed
- Store tasks in MongoDB

## Technologies Used

- **MongoDB** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – Runtime environment
- **CSS** – Styling

## Project Structure

```text
Todo-list.MERN/
│
├── server/
│   ├── server.js
│   ├── Task.js
│   └── .env
│
└── todo-mern/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    └── package.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/bala-74/TODOLIST.git
```

### 2. Set up the backend

```bash
cd TODOLIST/server
npm install
```

Create a `.env` file inside the `server` folder and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node server.js
```

### 3. Set up the frontend

Open another terminal:

```bash
cd TODOLIST/todo-mern
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Note

The MongoDB connection string is stored in a local `.env` file and is not included in the repository.

---

**Built as a beginner MERN stack learning project.**