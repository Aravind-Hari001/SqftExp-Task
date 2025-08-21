require('dotenv').config();
const express = require('express');
const { Todos } = require('../DB/models');  // Sequelize model import

const app = express();


const addTodos = async (req, res) => {
    const { title } = req.body;
    try {
        const todo = await Todos.create({ title, status: false }); // default status false
        res.status(201).json(todo);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create todo' });
    }
};

// Get all todos
const getTodos = async (req, res) => {
    try {
        const todos = await Todos.findAll({ order: [['id', 'ASC']] });
        res.json(todos);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch todos' });
    }
};

// Update a todo
const changeTodos = async (req, res) => {
    const id = parseInt(req.params.id);
    const { title, status } = req.body;
    try {
        const todo = await Todos.findByPk(id);
        if (!todo) return res.status(404).json({ error: 'To-do not found' });

        todo.title = title !== undefined ? title : todo.title;
        todo.status = status !== undefined ? status : todo.status;

        await todo.save();
        res.json(todo);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update todo' });
    }
};

// Delete a todo
const deleteTodos = async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const todo = await Todos.findByPk(id);
        if (!todo) return res.status(404).json({ error: 'To-do not found' });

        await todo.destroy();
        res.json({ message: 'To-do deleted', todo });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete todo' });
    }
};

module.exports = { getTodos, changeTodos, addTodos, deleteTodos }