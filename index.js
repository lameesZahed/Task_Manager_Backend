const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// الاتصال بـ MongoDB
const dbUrl = "mongodb+srv://Lamees_Zahed:lamosa17@cluster0.l23gp09.mongodb.net/tasksDB?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(dbUrl)
    .then(() => console.log("✅ Connected to MongoDB Atlas Cloud!"))
    .catch(err => console.error("❌ Connection error", err));

const Task = mongoose.model('Task', new mongoose.Schema({
    title: String,
    isDone: { type: Boolean, default: false }
}));

// API Endpoints
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.send(tasks);
});

app.post('/tasks', async (req, res) => {
    let task = new Task(req.body);
    task = await task.save();
    res.status(201).send(task);
});

// ميزة التعديل (Update) - مهمة جداً للـ Checkbox
app.put('/tasks/:id', async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id, 
            { isDone: req.body.isDone }, 
            { new: true }
        );
        res.send(task);
    } catch (err) {
        res.status(404).send("Task not found");
    }
});

app.delete('/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.send({ message: "Task Deleted" });
});

const port = 3000;
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));