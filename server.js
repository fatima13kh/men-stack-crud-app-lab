const dotenv = require("dotenv"); // require package
dotenv.config(); // configure dotenv

const express = require('express');

const methodOverride = require("method-override"); // new
const morgan = require('morgan');

 const path = require("path");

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

app.use(methodOverride("_method")); // new

app.use(morgan('dev'));


 app.use(express.static(path.join(__dirname, "public")));



// Routes

// GET /
app.get("/", async (req, res) => {
  res.render("index.ejs");
});

// GET /planets
app.get("/planets", async (req, res) => {
  const allPlanets = await Planet.find();
  res.render("planets/index.ejs", { planets: allPlanets });
});

// POST /planets
app.post("/planets", async (req, res) => {
  if (req.body.hasRings === "on") {
    req.body.hasRings = true;
  } else {
    req.body.hasRings = false;
  }
  await Planet.create(req.body);
  res.redirect("/planets"); // redirect to index planets
});


// GET /planets/new
app.get("/planets/new", (req, res) => {
  res.render("planets/new.ejs");
});


app.get("/planets/:planetId", async (req, res) => {
  const foundPlanet = await Planet.findById(req.params.planetId);
  res.render("planets/show.ejs", { planet: foundPlanet });
});

// Delete /planets/:planetId
app.delete("/planets/:planetId", async (req, res) => {
  await Planet.findByIdAndDelete(req.params.planetId);
  res.redirect("/planets");
});

// GET localhost:3000/planets/:planetId/edit
app.get("/planets/:planetId/edit", async (req, res) => {
  const foundPlanet = await Planet.findById(req.params.planetId);
  res.render("planets/edit.ejs", {
    planet: foundPlanet,
  });
});


// Update /planets/:planetId
app.put("/planets/:planetId", async (req, res) => {
  // Handle the 'hasRings' checkbox data
  if (req.body.hasRings === "on") {
    req.body.hasRings = true;
  } else {
    req.body.hasRings = false;
  }

  // Update the planet in the database
  await Planet.findByIdAndUpdate(req.params.planetId, req.body);

  // Redirect to the planet's show page to see the updates
  res.redirect(`/planets/${req.params.planetId}`);
});



// POST /planets
app.post("/planets", async (req, res) => {
  if (req.body.hasRings === "on") {
    req.body.hasRings = true;
  } else {
    req.body.hasRings = false;
  }
  await Planet.create(req.body);
  res.redirect("/planets/new");
});

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
