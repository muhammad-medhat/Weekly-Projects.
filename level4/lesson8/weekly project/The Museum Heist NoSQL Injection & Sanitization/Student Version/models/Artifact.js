const mongoose = require("mongoose");

const artifactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  // Add more fields here that make sense for a museum artifact
});

module.exports = mongoose.model("Artifact", artifactSchema);
