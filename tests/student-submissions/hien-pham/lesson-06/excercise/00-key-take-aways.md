## 1. Git Clone
- Lấy code từ 1 repo có sẵn về repo cá nhân
```
git clone <url>
```
- SSH chỉ dành cho repo có quyền truy cập
- Với repo không có quyền truy cập thì dùng đường link https để clone
- Để clone về thì cần mở terminal trong 1 folder mong muốn
- Clone + đổi tên
```
git clone <url> <tên mới>
```
- Clone = https mỗi lần push/pull sẽ phải nhập lại mật khẩu

## 2. Git Push
- Đưa code từ vùng repository lên github
```
git push origin <tên nhánh>
```
`origin` là tên của provider gitHub (VD của các provider: gitHub, gitLab, Bitbucket)
```
git push <remote name> <branch name>
```
`remote name` là tên mình đặt cho việc liên kết với repo trên gitHub (hoặc provider)

## 3. Git Pull
- Cần checkout về nhánh mong muốn. Sau đó chạy lệnh
```
git pull origin <tên nhánh>
```

## 4. Git Stashing
- Lưu thay đổi trước khi chuyển nhánh
- VD: Đứng ở nhánh main, cần thay đổi ở nhánh khác, dùng stashing để lưu tạm trước khi chuyển nhánh
```
git stash
```
- Lấy lại phần lưu tạm
```
git stash pop
```
- Lệnh `stash` chỉ lưu lại những file đã đươc git quản lý trước đó
- Với file mới thì cần chạy lệnh sau
```
git stash -u
```
- Danh sách các stash lưu tạm
```
git stash list
```
- Lấy ra đúng stash mình mong muốn
```
git stash pop stash@{0}
```
- Đặt tên cho stash
```
git stash save "tên_stash"
```

## 5. Merge Requets
- Git > New Pull Request > Chọn nhánh > Nhấn Create Pull Request > Input tên + mô tả của pull request > Chọn reviewer >> Copy link pull request và gửi cho reviewer
- Gộp từ nhánh này sang nhánh khác

## 6. Git Convention
- Đặt tên branch
    - feat/checkout   
    - fix/fill-info   
    - feat/lesson-6-long   
```
<type>/<short-description>   
```
- type:   
    - feat: tính năng mới   
    - fix: sửa lỗi   
    - conf: thay đổi cấu hình (config)   
    - chore: các thay đổi “lặt vặt”: Xóa file không dùng, đổi tên file,...  
- short-description: Mục đích của branch được tạo ra 

## 7 Javascript clas
- Class dùng để khai báo kiểu dữ liệu
- Là 1 khuôn mãu định nghĩa các thuộc tính và phương thức mà các thuộc tính class sẽ có

const nganNguyen = {
    name: "Ngan",
    role: "student"
};
const hienPham = {
    name: "Hien",
    role: "student"
};
const thaoNguyen = {
    name: "Thao",
    role: "student"
};

- Thay vì tạo nhiều biến/hằng thì có thể tạo khuôn cho object bằng cách dùng Class
- Tên class dùng PascalCase
```
class <tên-class> {
    thuộc tính / property;
    hàm khởi tạo / constructor;
    phương thức / method
}
```
- Trong class không cần dùng let/const để khai báo
```
    class Students {
        name;
        role
        constructor(name, role) {
            this.name = name;
            this.role = role;
        }
- method - Là các hàm được gắn với class, thường để thực hiện các hành động liên quan đến class đó  
- method đươc coi là 1 hàm => có thể thêm tham số
    sayMyName () {
        console.log(`Tên tôi là ${this.name}`);
    }
    saySomething(message) {
        console.log(`Say something: ${message}`);
        return `Say something: ${message}`;
    }
    }
```

const nganNguyen = new Students("Ngan Nguyen", "Student");  
const hienPham = new Students("Hiền", "QC");  
 
console.log(hienPham);  
console.log(hienPham.name, hienPham.role);  
hienPham.sayMyName();  
hienPham.saySomething("Playwright");  

const message = hienPham.saySomething("Playwright");  
console.log(message)

- Tại sao cần Class
    - Tái sử dụng code
    - Tăng tính năng linh hoạt

## 8. Typescript interface
- TypeScript (TS) là JavaScript cải tiến, thêm kiểu dữ liệu để code rõ ràng hơn.
- Giúp phát hiện lỗi ngay khi viết code (ví dụ: gán sai kiểu dữ liệu).
- TS được biên dịch thành JavaScript để chạy.
```
let age: number = 25; // Phải là số
let name1: string = "John"; // Phải là chuỗi
let teams: string[] = ["Team A", "Team B"]; // Mảng chuỗi
// age = "30"; // Lỗi: TS báo không thể gán chuỗi cho số
```

- Interface trong TypeScript
    - Interface định nghĩa cấu trúc cho đối tượng (như cầu thủ trong đội bóng).
    - Đảm bảo đối tượng có đúng các thuộc tính và kiểu dữ liệu.
```
interface Player {
    name: string;
    position: string;
    jerseyNumber: number;
}
let player: Player = { name: "John", position: "Forward", jerseyNumber: 10 };

console.log(player)
```

Cách run TS:
- `npx ts-node <path_file>`
- `npx tsx <path_file>`
