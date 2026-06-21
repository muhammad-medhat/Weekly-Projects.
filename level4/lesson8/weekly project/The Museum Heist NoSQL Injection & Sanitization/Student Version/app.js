const express = require("express");
const mongoose = require("mongoose");
// Import mongo-sanitize here
const Artifact = require("./models/Artifact");

const app = express();
app.use(express.json());

const DB_CONNECTION_STRING =
  "mongodb+srv://student:password%40123@cluster0.vvcdd9b.mongodb.net/?appName=Cluster0";

app.post("/artifacts/search", async (req, res) => {
  try {
    // TODO: Read the incoming request body into a variable

    const results = await Artifact.find(/* pass your variable here */);
    res.json(results);
  } catch (err) {
    res.status(400).json({ error: "Invalid search query" });
  }
});

// TODO: Connect to db and listen to port.
