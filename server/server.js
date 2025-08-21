require('dotenv').config();
const express = require('express');
const cors = require('cors');
const  Router = require('./Routes');

const port = process.env.PORT || 8000;
const app = express();
const corsOptions = {
  origin: process.env.FRONTEND_APP_URL || 'http://localhost:3000',
};

app.use(express.json());
app.use(cors(corsOptions));

app.use(Router)

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
