const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/stations.json');

function getAllStations() {
    try {
        const fileData = fs.readFileSync(dataPath, 'utf-8');
        return JSON.parse(fileData);
    } catch (error) {
        console.error("Error reading station data:", error);
        return [];
    }
}

function calculateFare(originName, destinationName) {
    const stations = getAllStations();
    
    const origin = stations.find(s => s.name.toLowerCase() === originName.toLowerCase());
    const destination = stations.find(s => s.name.toLowerCase() === destinationName.toLowerCase());

    if (!origin || !destination) {
        return { error: "One or both stations could not be found." };
    }

    const zoneDifference = Math.abs(origin.zone - destination.zone);
    let price = 0;

    if (zoneDifference === 0) {
        price = 10;
    } else if (zoneDifference === 1) {
        price = 15;
    } else if (zoneDifference === 2) {
        price = 20;
    } else {
        price = 25;
    }

    return {
        origin: origin.name,
        destination: destination.name,
        zonesTraveled: zoneDifference + 1,
        fare: `${price} EGP`
    };
}

module.exports = {
    getAllStations,
    calculateFare
};