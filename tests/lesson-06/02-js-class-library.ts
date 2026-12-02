/*
Tạo file 02-js-class-library.ts để thực hiện bài tập sau:
Mô tả: Bạn đang xây dựng một ứng dụng quản lý thư viện. Hãy tạo một class để lưu trữ
thông tin sách và các phương thức để thao tác với dữ liệu này.
Yêu cầu:
- Tạo một class Library chứa các thuộc tính: name, location, books (mảng
các sách).
- Tạo một phương thức addBook để thêm sách vào thư viện.
- Tạo một phương thức findBook để tìm sách theo tiêu đề.
*/

interface Books {
    bookName: string;
}

class Library {
    name: string;
    location: string;
    books: Books[];

    constructor(name: string, location: string, books: Books[] = []) {
        this.name = name;
        this.location = location;
        this.books = books;
    }

    addBook(book: Books) {
        this.books.push(book);
    }

    findBook(title: string): Books[] {
        return this.books.filter(book => book.bookName.toLowerCase().includes(title.toLowerCase()));
    }
}

// const library = new Library('Thư viện A', 'Hà Nội');
// library.addBook({ bookName: 'Dế Mèn Phiêu Lưu Ký tắt đèn' });
// library.addBook({ bookName: 'Tắt Đèn' });
// library.addBook({ bookName: 'Tắt Đè' });


// console.log(library.findBook('Tắt Đèn'));