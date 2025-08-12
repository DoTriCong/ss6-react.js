class Student {
  private id: number;
  private name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  getId(): number {
    return this.id;
  }

  getName(): string {
    return this.name;
  }
}

class Classroom {
  students: Student[] = [];

  showStudents(): void {
    console.log("Danh sách học sinh:");
    this.students.forEach((student) =>
      console.log(`ID: ${student.getId()}, Name: ${student.getName()}`)
    );
  }

  addStudent(student: Student): void {
    this.students.push(student);
  }

  filterStudent(id: number): Student | undefined {
    return this.students.find((student) => student.getId() === id);
  }

  addStudentInClass(studentList: Student[], id: number): void {
    const index = studentList.findIndex((student) => student.getId() === id);
    if (index !== -1) {
      this.addStudent(studentList[index]);
      studentList.splice(index, 1);
    }
  }
}

let allStudents: Student[] = [
  new Student(1, "An"),
  new Student(2, "Bình"),
  new Student(3, "Cường"),
  new Student(4, "Dũng"),
  new Student(5, "Hà"),
  new Student(6, "Lan"),
];
let classA = new Classroom();
let classB = new Classroom();

[1, 2, 3].forEach((id) => classA.addStudentInClass(allStudents, id));
[4, 5, 6].forEach((id) => classB.addStudentInClass(allStudents, id));

classA.showStudents();
classB.showStudents();
