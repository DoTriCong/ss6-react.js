"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    speed;
    constructor() {
        this.speed = 0;
    }
    speedUp() {
        this.speed += 10;
        console.log(`Tăng tốc: ${this.speed} km/h`);
    }
    speedDown() {
        this.speed = Math.max(0, this.speed - 5);
        console.log(`Giảm tốc: ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Dừng lại: ${this.speed} km/h`);
    }
    getSpeed() {
        return this.speed;
    }
}
const myVehicle = new Vehicle();
myVehicle.speedUp();
myVehicle.speedUp();
myVehicle.speedDown();
myVehicle.stop();
//# sourceMappingURL=ex5.js.map