const express = require('express');
const { getTodos, addTodos, changeTodos, deleteTodos } = require('./routes');
const router = express.Router();

router.get('/todos',getTodos);
router.post('/todos',addTodos);
router.put('/todos/:id',changeTodos);
router.delete('/todos/:id',deleteTodos);

module.exports=router;