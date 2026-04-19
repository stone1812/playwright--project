# Test Cases: Module Home (Trang chủ)

## 1. Ngữ cảnh hệ thống (System Context)
- **Loại app**: Web Application.
- **Nền tảng**: Google Chrome (Desktop).
- **Môi trường**: 
  - Dev: [https://e-commerce-dev.betterbytesvn.com/](https://e-commerce-dev.betterbytesvn.com/)
  - Prod: [https://e-commerce.betterbytesvn.com/](https://e-commerce.betterbytesvn.com/)
- **Người dùng**: Guest (Chưa đăng nhập) & Logged-in User (Đã đăng nhập).

---

## 2. Functional Test Cases (Kiểm thử chức năng)

| ID | Title | Preconditions | Steps | Expected Result | Priority | Test Data |
|:---|:---|:---|:---|:---|:---|:---|
| **HC-01** | Kiểm tra hiển thị Logo và Title | Trang chủ đã tải | 1. Quan sát tiêu đề trang.<br>2. Click vào Logo của trang web. | 1. Title là "E-commerce site for automation testing".<br>2. Logo điều hướng về đúng trang chủ. | High | N/A |
| **HC-02** | Kiểm tra Menu điều hướng chính | Trang chủ đã tải | 1. Kiểm tra hiển thị Home, Shop, My account, Cart.<br>2. Click vào từng liên kết. | 1. Các liên kết hiển thị đầy đủ.<br>2. Mỗi link điều hướng đến đúng trang tương ứng. | High | N/A |
| **HC-03** | Tìm kiếm sản phẩm hợp lệ | Có sản phẩm "Postman" | 1. Nhập "Postman" vào ô tìm kiếm ở Header.<br>2. Nhấn Enter hoặc click icon kính lúp. | Hiển thị danh sách các sản phẩm liên quan đến "Postman". | High | "Postman" |
| **HC-04** | Tìm kiếm sản phẩm không tồn tại | N/A | 1. Nhập một chuỗi ký tự ngẫu nhiên vào ô tìm kiếm.<br>2. Thực hiện tìm kiếm. | Hiển thị thông báo "No products were found matching your selection". | Medium | "xyz123abc" |
| **HC-05** | Tìm kiếm với ký tự đặc biệt | N/A | 1. Nhập các ký tự đặc biệt (eg: !@#$%^*) vào ô tìm kiếm.<br>2. Thực hiện tìm kiếm. | Hệ thống xử lý an toàn, hiển thị không tìm thấy kết quả hoặc thông báo lỗi hợp lệ. | Low | "!@#$%" |
| **HC-06** | Kiểm tra phân trang (Pagination) | >12 sản phẩm | 1. Cuộn xuống cuối danh sách sản phẩm.<br>2. Click chọn số trang "2". | Danh sách sản phẩm được cập nhật cho trang 2. | High | N/A |
| **HC-07** | Hiển thị Badge "Sale!" | Có sản phẩm giảm giá | 1. Tìm các sản phẩm đang được giảm giá. | Sản phẩm giảm giá phải hiển thị Badge "Sale!" nổi bật trên ảnh. | Medium | N/A |
| **HC-08** | Điều hướng footer | N/A | 1. Cuộn xuống Footer.<br>2. Click vào các link danh mục (Category). | Điều hướng đến trang Shop đã được filter theo danh mục đó. | Medium | N/A |
| **HC-09** | Nút "Back to Top" | Đã cuộn trang xuống | 1. Cuộn trang xuống dưới.<br>2. Click vào nút mũi tên đi lên. | Trang web tự động cuộn mượt mà lên đầu trang. | Low | N/A |
| **HC-10** | Kiểm tra Validation tìm kiếm trống | N/A | 1. Để trống ô tìm kiếm.<br>2. Nhấn Enter. | Hệ thống không thực hiện search hoặc hiển thị toàn bộ sản phẩm (tùy logic design). | Medium | Empty string |

---

## 3. Performance Test Cases (Kiểm thử hiệu năng)

| ID | Scenario Description | Type | Concurrent Users | Duration | Steps | Expected Result | Metrics |
|:---|:---|:---|:---|:---|:---|:---|:---|
| **HP-01** | Kiểm tra thời gian tải trang cơ bản | Load Testing | 50 users | 5 mins | Truy cập trang chủ liên tục với tải ổn định. | Response time < 2s; Error rate 0%. | Response Time, Throughput |
| **HP-02** | Kiểm tra khả năng chịu tải tối đa | Stress Testing | 500 users | 10 mins | Tăng dần số lượng user cho đến khi hệ thống chậm lại hoặc crash. | Xác định ngưỡng bắt đầu lag (bottleneck). Hệ thống không crash đột ngột. | CPU, Memory, DB latency |
| **HP-03** | Kiểm tra phản ứng với tải đột biến | Spike Testing | 0 -> 300 users | 1 min | Đột ngột gửi lượng lớn request trong thời gian cực ngắn. | Hệ thống vẫn xử lý được, có thể chậm hơn nhưng không chết server. | Error rate, Recovery time |
| **HP-04** | Kiểm tra độ ổn định dài hạn | Endurance | 100 users | 24 hours | Duy trì mức tải trung bình trong thời gian dài. | Không bị rò rỉ bộ nhớ (Memory leak), DB không bị treo. | Memory usage, Disk I/O |

---

## 4. Yêu cầu bổ sung & Xử lý lỗi
- **Xử lý lỗi mạng**: Kiểm tra hành vi khi mất kết nối mạng đột ngột lúc đang load trang (Hiển thị icon retry hoặc thông báo offline).
- **Concurrency**: Kiểm tra nếu 2 user cùng click "Add to cart" một sản phẩm cuối cùng (Xử lý race condition).
- **Bottleneck tiềm ẩn**: Hình ảnh sản phẩm quá lớn chưa được optimize có thể làm chậm thời gian load trang (Lighthouse audit).
- **Validation**: Đảm bảo các input field không chấp nhận script injection (XSS protection).
