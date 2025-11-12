const express = require('express');
const router = express.Router();
const Task = require('../models/tasks');

// Create a new task
router.post('/', async (req, res) => {
    try{
        const { title, description } = req.body;
        const newTask = new Task({ title, description });
        await newTask.save();
        res.status(201).json(newTask);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
})

// Get all tasks
router.get('/', async (req, res) => {
    try {
        const tasks =  await Task.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
})

//get a single task by ID
router.get('/:_id', async (req, res) => {
    try {
        const task = await Task.findById(req.params._id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }res.status(200).json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
})

// Update a task by ID
router.put('/:id', async (req, res) => {
    try {
        const { title, description, completed } = req.body;
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, completed },
            { new: true, runValidators: true }
        );
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }res.status(200).json(task);
    }catch (err) {
        res.status(500).json({ message: err.message });
    }
})

//Delete a task by ID
router.delete('/:id', async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }res.status(200).json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
})

module.exports = router;