abstract class Shape {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }

  public getName(): string {
    return this.name;
  }
  public abstract getSize(): string;
}
class Rectangle extends Shape {
  private width: number;    
  private height: number;

  constructor(name: string, width: number, height: number) {
    super(name);
    this.width = width;
    this.height = height;
  }

  public getSize(): string {
    return `Width: ${this.width}, Height: ${this.height}`;
  }
}
const rect = new Rectangle("Hình chữ nhật", 10, 5);
console.log(rect.getName()); 
console.log(rect.getSize()); 
