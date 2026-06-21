require('dotenv').config();
const express = require('express');
const requestLogger = require('./middleware/logger');
const { getAllStations, calculateFare } = require('./utils/fareCalculator');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(requestLogger);

app.get('/api/stations', (req, res) => {
    const stations = getAllStations();
    res.status(200).json({
        success: true,
        count: stations.length,
        data: stations
    });
});

app.get('/api/fare', (req, res) => {
    const { origin, destination } = req.query;

    if (!origin || !destination) {
        return res.status(400).json({
            success: false,
            error: "Query parameters 'origin' and 'destination' are strictly required."
        });
    }

    const tripDetails = calculateFare(origin, destination);

    if (tripDetails.error) {
        return res.status(404).json({
            success: false,
            error: tripDetails.error
        });
    }

    res.status(200).json({
        success: true,
        data: tripDetails
    });
});

app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route endpoint not found." });
});

app.listen(PORT, () => {
    console.log(`🚀 Cairo Monorail backend online running on port ${PORT}`);
});