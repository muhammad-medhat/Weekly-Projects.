const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
  severity: { type: String },
  target: { type: String },
  timestamp: { type: Date, default: Date.now },
  payload: { type: mongoose.Schema.Types.Mixed },
});

module.exports = mongoose.model("Log", logSchema);
