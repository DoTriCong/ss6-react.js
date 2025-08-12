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
    setName(newName) {
        this.name = newName;
    }
}
let allStudents = [];
class Classroom {
    students = [];
    showStudents(className) {
        console.log(`Danh sách học sinh ${className}:`);
        this.students.forEach((student) => console.log(`ID: ${student.getId()}, Name: ${student.getName()}`));
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.find((student) => student.getId() === id);
    }
    addStudentInClass(studentId) {
        const index = allStudents.findIndex((s) => s.getId() === studentId);
        if (index !== -1) {
            this.addStudent(allStudents[index]);
            allStudents.splice(index, 1);
        }
    }
    removeStudent(studentId) {
        const index = this.students.findIndex((s) => s.getId() === studentId);
        if (index !== -1) {
            const removed = this.students.splice(index, 1)[0];
            allStudents.push(removed);
            console.log(`Đã xóa học sinh ID ${studentId} khỏi lớp.`);
        }
        else {
            console.warn(`Không tìm thấy học sinh ID ${studentId} trong lớp.`);
        }
    }
    editStudent(studentId, newName) {
        const student = this.students.find((s) => s.getId() === studentId);
        if (student) {
            student.setName(newName);
            console.log(`Đã cập nhật tên học sinh ID ${studentId} thành "${newName}".`);
        }
        else {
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
[4, 5, 6].forEach((id) => classB.addStudentInClass(id));
classA.showStudents("Lớp A");
classB.showStudents("Lớp B");
classA.removeStudent(2);
classB.editStudent(4, "Dũng Pro");
classA.showStudents("Lớp A sau khi xóa");
classB.showStudents("Lớp B sau khi sửa");
//# sourceMappingURL=ex7.js.map