const express = require('express');
const app = express();
require('dotenv').config();

/* require all the routes here */ 
const authRouter = require("./routes/auth")

app.use(express.json());

/* use all the routes here */
app.use("/api/auth",authRouter);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

module.exports = app;