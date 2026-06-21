const { calculateFare, getAllStations } = require('./utils/fareCalculator');

const args = process.argv.slice(2);
const command = args[0];

if (!command) {
    console.log("\n🚄 Welcome to Cairo Monorail CLI System!");
    console.log("Usage:");
    console.log("  node cli.js list                            - List all active monorail stations");
    console.log("  node cli.js fare \"[Origin]\" \"[Destination]\" - Calculate ticket prices\n");
    process.exit(0);
}

if (command === 'list') {
    console.log("\n=== Active Cairo Monorail Stations ===");
    getAllStations().forEach(s => {
        console.log(`• ${s.name} [Line: ${s.line} | Zone: ${s.zone}]`);
    });
} else if (command === 'fare') {
    const origin = args[1];
    const destination = args[2];

    if (!origin || !destination) {
        console.error("❌ Error: Please specify both an origin and a destination station.");
        console.log('Example: node cli.js fare "Stadium" "New Cairo"');
        process.exit(1);
    }

    const result = calculateFare(origin, destination);
    if (result.error) {
        console.error(`❌ ${result.error}`);
    } else {
        console.log("\n=== Ticket Booking Receipt ===");
        console.log(`From:        ${result.origin}`);
        console.log(`To:          ${result.destination}`);
        console.log(`Zones:       ${result.zonesTraveled}`);
        console.log(`Total Price: ${result.fare}\n`);
    }
} else {
    console.log("❌ Unknown command. Type 'node cli.js' for help options.");
}