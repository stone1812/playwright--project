# Test Plan: Home Module

## 1. Executive Summary
Tài liệu này xác định chiến lược, phạm vi và kế hoạch kiểm thử cho module **Trang chủ (Home)** của hệ thống E-commerce. Mục tiêu là đảm bảo giao diện người dùng, các tính năng điều hướng và công cụ tìm kiếm hoạt động ổn định trên cả môi trường Development và Production.

## 2. Mục tiêu Kiểm thử
- Xác nhận tất cả các thành phần giao diện (Logo, Menu, Footer) hiển thị đúng.
- Đảm bảo tính chính xác của chức năng tìm kiếm sản phẩm.
- Kiểm tra tính tương thích trên trình duyệt Chrome.
- Đánh giá hiệu chuẩn (Performance) cơ bản của trang chủ.

## 3. Phạm vi Kiểm thử (Scope)
### In-scope
- Header, Footer, Navigation Menu.
- Chức năng Tìm kiếm (Header & Footer).
- Danh sách sản phẩm (Product Grid), Phân trang (Pagination).
- Hiển thị banner, khuyến mãi (Sale badge).
- Điều hướng đến trang chi tiết sản phẩm, giỏ hàng, tài khoản.

### Out-of-scope
- Quy trình thanh toán chi tiết (Checkout flow).
- Quản lý tài khoản (My Account) - trừ phần điều hướng.
- Backend API testing (ngoài phạm vi kiểm thử manual này).

## 4. Chiến lược Kiểm thử (Testing Strategy)
- **Manual Testing**: Kiểm thử thủ công các luồng nghiệp vụ chính.
- **Exploratory Testing**: Kiểm thử khám phá các trường hợp ngoại lệ.
- **Regression Testing**: Đảm bảo các thay đổi không làm hỏng tính năng hiện tại.
- **Cross-environment Testing**: Thực hiện trên cả Dev và Prod.

## 5. Yêu cầu Môi trường
- **URL Dev**: [https://e-commerce-dev.betterbytesvn.com/](https://e-commerce-dev.betterbytesvn.com/)
- **URL Prod**: [https://e-commerce.betterbytesvn.com/](https://e-commerce.betterbytesvn.com/)
- **Trình duyệt**: Google Chrome (phiên bản mới nhất).
- **Thiết bị**: Desktop/Laptop.

## 6. Tiêu chí Entry/Exit
### Entry Criteria
- Mã nguồn đã được deploy lên môi trường tương ứng.
- Tài liệu yêu cầu đã được phê duyệt.
- Dữ liệu sản phẩm mẫu đã có sẵn trong hệ thống.

### Exit Criteria
- 100% test cases quan trọng (High priority) đã được thực thi và Pass.
- Không còn lỗi nghiêm trọng (Critical/Blocker) tồn tại.
- Báo cáo kết quả kiểm thử đã được hoàn tất.

## 7. Đánh giá và Giảm thiểu Rủi ro
| Rủi ro | Tác động | Giải pháp Giảm thiểu |
|:---|:---|:---|
| Môi trường Dev không ổn định | Cao | Thông báo ngay cho team Dev; ưu tiên test trên Prod nếu cần. |
| Dữ liệu sản phẩm thay đổi liên tục | Trung bình | Sử dụng bộ dữ liệu test cố định hoặc ghi chú rõ test data đã dùng. |
| Network latency ảnh hưởng performance | Trung bình | Thực hiện performance test vào các khung giờ khác nhau để lấy trung bình. |

## 8. Kế hoạch Thời gian (Timeline)
- **Chuẩn bị**: 1 ngày (Viết test case).
- **Thực thi**: 2 ngày (Vòng 1 - Dev, Vòng 2 - Prod).
- **Báo cáo**: 0.5 ngày.
