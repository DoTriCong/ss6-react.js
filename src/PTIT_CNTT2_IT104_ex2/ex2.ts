abstract class Job{
    protected type: string;
    constructor(type: string){
        this.type =type;
    }
    printType(): void{
        console.log(`Loai cong viec : ${this.type}`);
    }
    public abstract calculateSalary(): number;
}
class PartimeJob extends Job {
  private workingHour: number;
  constructor(workingHour: number) {
    super("Part-time");
    this.workingHour = workingHour;
  }
  public calculateSalary(): number {
    return this.workingHour * 30000;
  }
}
class FulltimeJob extends Job {
  constructor() {
    super("Full-time");
  }

  public calculateSalary(): number {
    return 10000000;
  }
}

const partime = new PartimeJob(80); 
const fulltime = new FulltimeJob();

partime.printType();
console.log(`Lương: ${partime.calculateSalary().toLocaleString()} VND`);

fulltime.printType();
console.log(`Lương: ${fulltime.calculateSalary().toLocaleString()} VND`);