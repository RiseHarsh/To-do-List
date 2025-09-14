const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const Task = require('./models/schema');
const { accessSync } = require('fs');

app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); 
app.use(methodOverride('_method'));

main().then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/taskManager');
};

app.get('/', async (req, res) => {
  try {
    const [ptasks, ctasks, itasks] = await Promise.all([
      Task.countDocuments({ status: "Pending" }),
      Task.countDocuments({ status: "Completed" }),
      Task.countDocuments({ status: "In Progress" })
    ]);

    res.render('home', { ptasks, ctasks, itasks });
  } catch (err) {
    console.error("Error fetching task counts:", err);
    res.status(500).send("Server Error");
  }
});

app.get('/tasks/new', (req, res) => {
    res.render('add-new-tasks');
});

app.post('/tasks', (req, res) => {
    const { title,description, dueDate,priority, status } = req.body;
    const newTask = new Task({title,description, dueDate,priority, status });
    // console.log(newTask);
    newTask.save();
    // alert("Task Added Successfully");
    res.redirect('/tasks');
});

app.delete('/tasks/:id', async (req, res) => {
    const { id } = req.params;
    await Task.findByIdAndDelete(id);
    res.redirect('/tasks');
});

app.post('/tasks/:id/complete', async (req, res) => {
  const { id } = req.params;
  await Task.findByIdAndUpdate(id, { status: 'Completed' });
  res.redirect('/tasks');
});

app.put('/tasks/:id', async (req,res) => {
  const {id} = req.params;
  await Task.findByIdAndUpdate(id, req.body);
  res.redirect('/tasks'); 
});

app.get('/tasks/:id/edit', async (req, res) => {
    const { id } = req.params;
    const editTask = await Task.findById(id);
    res.render('edit-task', { editTask });
});

app.get('/tasks', async (req,res) => {
    const tasks = await Task.find({});
    res.render('task-view', { tasks });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});