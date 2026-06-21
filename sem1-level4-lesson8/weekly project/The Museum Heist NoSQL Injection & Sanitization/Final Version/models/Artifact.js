const mongoose = require("mongoose");

const artifactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  origin: { type: String, required: true },
  period: { type: String, required: true },
  material: { type: String, required: true },
  discoveryLocation: { type: String },
});

module.exports = mongoose.model("Artifact", artifactSchema);
