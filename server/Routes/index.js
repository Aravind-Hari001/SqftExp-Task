const express = require('express');
const TodoRouter = require('../Todo');
const app = express();

app.use(TodoRouter);

module.exports=app;