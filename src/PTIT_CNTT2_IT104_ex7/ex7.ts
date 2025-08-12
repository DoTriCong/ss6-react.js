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

  setName(newName: string): void {
    this.name = newName;
  }
}

let allStudents: Student[] = [];

class Classroom {
  students: Student[] = [];

  showStudents(className: string): void {
    console.log(`Danh sách học sinh ${className}:`);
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

  addStudentInClass(studentId: number): void {
    const index = allStudents.findIndex((s) => s.getId() === studentId);
    if (index !== -1) {
      this.addStudent(allStudents[index]);
      allStudents.splice(index, 1);
    }
  }

  removeStudent(studentId: number): void {
    const index = this.students.findIndex((s) => s.getId() === studentId);
    if (index !== -1) {
      const removed = this.students.splice(index, 1)[0];
      allStudents.push(removed);
      console.log(`Đã xóa học sinh ID ${studentId} khỏi lớp.`);
    } else {
      console.warn(`Không tìm thấy học sinh ID ${studentId} trong lớp.`);
    }
  }

  editStudent(studentId: number, newName: string): void {
    const student = this.students.find((s) => s.getId() === studentId);
    if (student) {
      student.setName(newName);
      console.log(`Đã cập nhật tên học sinh ID ${studentId} thành "${newName}".`);
    } else {
      console.warn(`Không tìm thấy học sinh ID ${studentId} để cập nhật.`);
    }
  }
}
allStudents.push(new Student(1, "An"));
allStudents.push(new Student(2, "Bình"));
allStudents.push(new Student(3, "Cường"));
allStudents.push(new Student(4, "Dũng"));
allStudents.push(new Student(5, "Hà"));
allStudents.push(new Student(6, "Lan"));

let classA = new Classroom();
let classB = new Classroom();

[1, 2, 3].forEach((id) => classA.addStudentInClass(id));
[4, 5, 6].forEach((id) => classB.addStudentInClass(id))
classA.showStudents("Lớp A");
classB.showStudents("Lớp B");
classA.removeStudent(2);
classB.editStudent(4, "Dũng Pro");
classA.showStudents("Lớp A sau khi xóa");
classB.showStudents("Lớp B sau khi sửa");
