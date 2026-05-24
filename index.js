"use strict";
// Implement the Car class based on the Vehicle interface
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implement the start method
    start() {
        console.log("Car engine started");
    }
}
// Create an instance of the Car class
const myCar = new Car("Toyota", "Camry", 2023);
// Call the start method
myCar.start();
// Optional: Log properties to verify initialization
console.log(`Vehicle: ${myCar.make} ${myCar.model} (${myCar.year})`);
