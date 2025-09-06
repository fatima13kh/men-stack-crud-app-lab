const dotenv = require("dotenv"); // require package
dotenv.config(); // configure dotenv

const express = require('express');

const morgan = require('morgan');

const PORT = process.env.PORT || 3000;

const app = express();

//Database Connection 
const mongoose = require("mongoose"); // require package
// Connect to MongoDB using the connection string in the .env file
mongoose.connect(process.env.MONGODB_URI);
// log connection status to terminal on start
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// Import the Planet model
const Planet = require("./models/planet.js");

//Middleware
app.use(express.urlencoded({ extended: false }));


app.use(morgan('dev'));



// GET /
app.get("/", async (req, res) => {
  res.render("index.ejs");
});


// GET /planets/new
app.get("/planets/new", (req, res) => {
  res.send("This route sends the user a form page!");
});


app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
