/*
2. Tạo file 02-js-class-order.ts để thực hiện bài tập sau:
Mô tả:
Bạn đang làm việc cho một cửa hàng trực tuyến và cần tạo một hệ thống quản lý đơn
hàng. Hãy tạo một class để lưu trữ thông tin đơn hàng và các phương thức để thao tác
với dữ liệu này.
Yêu cầu:
- Tạo một class Order chứa các thuộc tính: orderId, customerName, items
(mảng các sản phẩm), totalAmount.
- Sản phẩm bao gồm các thuộc tính: name, price, amount, discount
- Tạo một phương thức addItem để thêm sản phẩm vào đơn hàng.
- Tạo một phương thức calculateTotal để tính tổng số tiền của đơn hàng.
*/
interface Item {
    name: string,
    price: number,
    amount: number,
    discount: number
}

class Order {
    orderID: number;
    customerName: string;
    items: Item[];
    totalAmount: number;

    constructor(orderID: number, customerName: string, items: Item[] = []) {
        this.orderID = orderID;
        this.customerName = customerName;
        this.items = items;
        this.totalAmount = 0;
    }

    addItem(item: Item): void {
        this.items.push(item)
    }

    calculateTotal() {
        let sum = 0;
        for (const item of this.items) {
            let finalPrice = item.price * item.amount * (1 - item.discount / 100)
            sum += finalPrice
        }
        this.totalAmount = sum;
        return this.totalAmount;
    }
}

// const order = new Order(1, 'Nguyen Van A');
// order.addItem({ name: 'Áo thun', price: 200000, amount: 2, discount: 10 });
// order.addItem({ name: 'Quần jean', price: 500000, amount: 1, discount: 0 });

// console.log(order.calculateTotal());
// console.log(order);