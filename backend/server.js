// server.js (Node.js Backend)
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

mongoose.connect('mongodb://localhost/todosapp');

const TodoSchema = new mongoose.Schema({
  title: String,
  description: String,
  isCompleted: Boolean,
  createdAt: Date,
});
const Todo = mongoose.model('Todo', TodoSchema);

app.use(express.json());
app.use(cors());

app.get('/todos', async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

app.post('/add-todos', async (req, res) => {
  const todo = new Todo({ ...req.body, createdAt: new Date() });
  await todo.save();
  res.json(todo);
});

app.patch('/todos/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    // Toggle the isCompleted status
    todo.isCompleted = !todo.isCompleted;

    await todo.save();

    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// ...more endpoints for PATCH (toggle complete), DELETE, etc.

app.listen(4000, () => console.log('Backend running on port 4000'));
