interface changeSpeed {
    speedUp(): void;
    speedDown(): void;
    stop(): void
}
class Vehicle implements changeSpeed {
  private speed: number;
  constructor() {
    this.speed = 0;
  }

  public speedUp(): void {
    this.speed += 10;
    console.log(`Tăng tốc: ${this.speed} km/h`);
  }

  public speedDown(): void {
    this.speed = Math.max(0, this.speed - 5);
    console.log(`Giảm tốc: ${this.speed} km/h`);
  }

  public stop(): void {
    this.speed = 0;
    console.log(`Dừng lại: ${this.speed} km/h`);
  }

  public getSpeed(): number {
    return this.speed;
  }
}
const myVehicle = new Vehicle();

myVehicle.speedUp();  
myVehicle.speedUp();   
myVehicle.speedDown();
myVehicle.stop();     
