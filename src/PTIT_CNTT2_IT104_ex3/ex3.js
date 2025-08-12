"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// abstract method
//Khi can su dung la:
// Khi ban muon ep buoc cac lop con phai dinh nghia hanh vi cu the
// dung trong thiet ke he thong co nhieu lop con voi hanh vi khac nhau nhung cung mot khuon mau
class Animal {
}
class Dog extends Animal {
    makeSound() {
        return "Gâu gâu";
    }
}
// method thong thuong
// khi dung la: 
// khi da biet ro logic xu ly va thuc thi ngay
//dung de chia se logic chung hoac xu ly noi bo trong class
class Animal {
    eat() {
        return "Đang ăn...";
    }
}
const cat = new Animal();
console.log(cat.eat());
//# sourceMappingURL=ex3.js.map