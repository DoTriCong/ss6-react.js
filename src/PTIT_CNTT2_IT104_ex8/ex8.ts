class Book {
  constructor(
    public id: number,
    public title: string,
    public author: string,
    public stock: number,
    public status: string = "available"
  ) {}
}

class LendedBook {
  constructor(
    public memberId: number,
    public bookId: number,
    public dueDate: Date
  ) {}
}

class Member {
  public lendedBooks: LendedBook[] = [];

  constructor(
    public id: number,
    public name: string,
    public contact: string,
    public status: string = "active"
  ) {}

  borrowBook(book: Book, dueDate: Date): void {
    if (book.stock > 0 && book.status === "available") {
      this.lendedBooks.push(new LendedBook(this.id, book.id, dueDate));
      book.stock--;
      if (book.stock === 0) book.status = "unavailable";
    }
  }
}

class Library {
  public books: Book[] = [];
  public members: Member[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  showBooks(): void {
    this.books.forEach((book) =>
      console.log(
        `ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${book.stock}, Status: ${book.status}`
      )
    );
  }

  addMember(member: Member): void {
    this.members.push(member);
  }

  findBookById(bookId: number): Book | undefined {
    return this.books.find((b) => b.id === bookId);
  }

  findMemberById(memberId: number): Member | undefined {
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
