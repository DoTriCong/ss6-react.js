"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
class Classroom {
    students = [];
    showStudents() {
        console.log("Danh sách học sinh:");
        this.students.forEach((student) => console.log(`ID: ${student.getId()}, Name: ${student.getName()}`));
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.find((student) => student.getId() === id);
    }
    addStudentInClass(studentList, id) {
        const index = studentList.findIndex((student) => student.getId() === id);
        if (index !== -1) {
            this.addStudent(studentList[index]);
            studentList.splice(index, 1);
        }
    }
}
let allStudents = [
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
//# sourceMappingURL=ex6.js.map