const fs = require('fs').promises;

const API_URL = "https://server-for-test-week-13.onrender.com/api/race";

async function getRaceData() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const serverData = await response.text();
        
        await fs.writeFile('./raceData.json', serverData);

        const rawData = await fs.readFile('./raceData.json', 'utf8');
        const data = JSON.parse(rawData);
        
        return data;
    } catch (error) {
        console.log("Error handling queue data.");
        throw error;
    }
}

module.exports = { getRaceData };
