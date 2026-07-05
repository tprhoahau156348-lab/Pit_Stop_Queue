const { getRaceData } = require('./raceService.js');

function searchCar(cars, carNumberToFind) {
    for (let i = 0; i < cars.length; i++) {
        if (cars[i].carNumber === carNumberToFind) {
            return cars[i];
        }
    }
    throw new Error(`No car found with number #${carNumberToFind} in the current race.`);
}
