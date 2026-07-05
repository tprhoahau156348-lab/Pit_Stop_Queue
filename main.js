const { getRaceData } = require('./raceService.js');

function searchCar(cars, carNumberToFind) {
    for (let i = 0; i < cars.length; i++) {
        if (cars[i].carNumber === carNumberToFind) {
            return cars[i];
        }
    }
    throw new Error(`No car found with number #${carNumberToFind} in the current race.`);
}

async function runPitStopQueue() {
    console.log("Pit Stop Queue - Race Team Management System");
    console.log('Race engineer: "Let\'s check the current queue status on the pit wall."');
    console.log("Loading queue data...\n");

    try {
        const data = await getRaceData();

        let completedPits = 0;
        let waitingCars = [];

        for (let i = 0; i < data.cars.length; i++) {
            if (data.cars[i].status === "done") {
                completedPits++;
            }
            if (data.cars[i].status === "waiting") {
                waitingCars.push(data.cars[i]);
            }
        }

        console.log("========== PIT STOP QUEUE ==========");
        console.log(`Race: ${data.raceName}`);
        console.log(`Lap: ${data.currentLap}/${data.totalLaps}`);
        console.log(`Total cars in race: ${data.cars.length}`);
        console.log(`Pit stops completed: ${completedPits}`);
        console.log("Cars waiting for pit stop:");

        for (let i = 0; i < waitingCars.length; i++) {
            console.log(`- Car #${waitingCars[i].carNumber} | Driver: ${waitingCars[i].driverName}`);
        }

        console.log("\nNext car to enter the pit:");
        let nextCar = waitingCars[0];
        console.log(`>> Car #${nextCar.carNumber} | Driver: ${nextCar.driverName}`);
        console.log("====================");
        console.log("===============");
        console.log(`Radio message to car #${nextCar.carNumber}: "Box box box, ${nextCar.driverName}, pit this lap!"`);

        console.log("\nSearch for a car by number ---");
        
        try {
            let foundCar = searchCar(data.cars, 44);
            console.log(`Found car #${foundCar.carNumber} | Driver: ${foundCar.driverName} | Status: ${foundCar.status}`);
        } catch (error) {
            console.log(`Error: ${error.message}`);
        }

        try {
            let missingCar = searchCar(data.cars, 99);
            console.log(`Found car #${missingCar.carNumber} | Driver: ${missingCar.driverName} | Status: ${missingCar.status}`);
        } catch (error) {
            console.log(`Error: ${error.message}`);
        }

        console.log("\nProcess completed successfully. The pit wall is up to date.");

    } catch (error) {
        console.log("Process failed due to data fetching issues.");
    }
}

runPitStopQueue();