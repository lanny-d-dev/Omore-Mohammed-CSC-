class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
        this.available = true;
    }
}

class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
        console.log(`"${book.title}" has been added to the library.`);
    }

    borrowBook(title) {
        const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
        
        if (!book) {
            console.log(`Sorry, "${title}" is not in our catalog.`);
            return;
        }

        if (book.available) {
            book.available = false;
            console.log(`Success! You have borrowed "${book.title}".`);
        } else {
            console.log(`Sorry, "${book.title}" is currently checked out.`);
        }
    }

    returnBook(title) {
        const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());

        if (!book) {
            console.log(`Error: "${title}" does not belong to this library.`);
            return;
        }

        if (!book.available) {
            book.available = true;
            console.log(`Thank you! "${book.title}" has been successfully returned.`);
        } else {
            console.log(`"${book.title}" was already available in the library.`);
        }
    }

    listAvailableBooks() {
        const availableBooks = this.books.filter(b => b.available);
        
        console.log("\n--- Currently Available Books ---");
        if (availableBooks.length === 0) {
            console.log("No books are currently available.");
        } else {
            availableBooks.forEach(book => {
                console.log(`• "${book.title}" by ${book.author} (${book.year})`);
            });
        }
        console.log("---------------------------------\n");
    }
}

const myLibrary = new Library();

const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", 1925);
const book2 = new Book("To Kill a Mockingbird", "Harper Lee", 1960);
const book3 = new Book("1984", "George Orwell", 1949);

myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);

myLibrary.listAvailableBooks();

myLibrary.borrowBook("1984");

myLibrary.listAvailableBooks();

myLibrary.borrowBook("1984");

myLibrary.returnBook("1984");

myLibrary.listAvailableBooks();
