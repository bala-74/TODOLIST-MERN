
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/tasks')
      .then(response => response.json())
      .then(data => setTasks(data))
      .catch(error => console.log(error));
  }, []);

  async function addTask() {
    if (task.trim() === "") return;

    try {
      const response = await fetch('http://localhost:4000/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ task: task })
      });

      if (!response.ok) {
        throw new Error("Failed to save task");
      }

      const savedTask = await response.json();

      setTasks([...tasks, savedTask]);
      setTask("");
    } catch (error) {
      console.log("Error adding task:", error);
    }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(
        `http://localhost:4000/tasks/${id}`,
        { method: 'DELETE' }
      );

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      setTasks(currentTasks =>
        currentTasks.filter(item => item._id !== id)
      );
    } catch (error) {
      console.log("Error deleting task:", error);
    }
  }

  function toggleTask(id) {
    const updatedTasks = tasks.map(item => {
      if (item._id === id) {
        return {
          ...item,
          completed: !item.completed
        };
      }
      return item;
    });

    setTasks(updatedTasks);
  }

  return (
    <div className="container">
      <h1>My Todo List</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button className="add-button" onClick={addTask}>
          Add
        </button>
      </div>

      <div className="task-list">
        {tasks.map(item => (
          <div className="task-item" key={item._id}>

            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleTask(item._id)}
            />

            <p className={item.completed ? "completed" : ""}>
              {item.name}
            </p>

            <button
              className="delete-button"
              onClick={() => deleteTask(item._id)}
            >
              Delete
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
