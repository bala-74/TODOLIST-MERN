
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Task = require('./task');

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_STR)
  .then(() => {
    console.log('MongoDB Connected Successfully');
  })
  .catch((error) => {
    console.log('MongoDB Connection Error:', error.message);
  });


// GET - Retrieve all tasks
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();

    res.json(tasks);

  } catch (error) {
    res.status(500).json({
      message: 'Error fetching tasks'
    });
  }
});


// POST - Save a new task
app.post('/tasks', async (req, res) => {
  try {
    const newTask = new Task({
      name: req.body.task,
      completed: false
    });

    await newTask.save();

    res.json(newTask);

  } catch (error) {
    res.status(500).json({
      message: 'Error saving task'
    });
  }
});


// DELETE - Delete a task
app.delete('/tasks/:id', async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.json({
      message: 'Task deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error deleting task'
    });
  }
});


// PUT - Update task completion status
app.put('/tasks/:id', async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { completed: req.body.completed },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.json(updatedTask);

  } catch (error) {
    res.status(500).json({
      message: 'Error updating task'
    });
  }
});


// Start server
app.listen(4000, () => {
  console.log('Server running on port 4000');
});
