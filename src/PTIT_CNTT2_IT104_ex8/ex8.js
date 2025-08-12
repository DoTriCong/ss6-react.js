"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    stock;
    status;
    constructor(id, title, author, stock, status = "available") {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class LendedBook {
    memberId;
    bookId;
    dueDate;
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Member {
    id;
    name;
    contact;
    status;
    lendedBooks = [];
    constructor(id, name, contact, status = "active") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
    borrowBook(book, dueDate) {
        if (book.stock > 0 && book.status === "available") {
            this.lendedBooks.push(new LendedBook(this.id, book.id, dueDate));
            book.stock--;
            if (book.stock === 0)
                book.status = "unavailable";
        }
    }
}
class Library {
    books = [];
    members = [];
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        this.books.forEach((book) => console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${book.stock}, Status: ${book.status}`));
    }
    addMember(member) {
        this.members.push(member);
    }
    findBookById(bookId) {
        return this.books.find((b) => b.id === bookId);
    }
    findMemberById(memberId) {
        return this.members.find((m) => m.id === memberId);
    }
}
const library = new Library();
library.addBook(new Book(1, "Lập trình Java", "Nguyễn Văn A", 3));
library.addBook(new Book(2, "TypeScript cơ bản", "Trần Thị B", 2));
library.showBooks();
const member1 = new Member(101, "Hà Minh", "ha.minh@example.com");
library.addMember(member1);
const bookToBorrow = library.findBookById(1);
if (bookToBorrow) {
    member1.borrowBook(bookToBorrow, new Date("2025-08-30"));
}
library.showBooks();
//# sourceMappingURL=ex8.js.map