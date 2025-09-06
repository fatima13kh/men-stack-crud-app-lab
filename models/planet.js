const mongoose = require('mongoose');

const planetSchema = new mongoose.Schema({
  name: String,
  hasRings: Boolean,
});

const Planet = mongoose.model("Planet", planetSchema); // create model

module.exports = Planet; // export model