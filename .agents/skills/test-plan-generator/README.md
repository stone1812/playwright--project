# Kỹ Năng: Kỹ Sư Kế Hoạch Kiểm Thử (Test Plan Generator)

Một kỹ năng toàn diện dành cho QA Engineer để tạo các kế hoạch kiểm thử (Test Plan), kịch bản kiểm thử thủ công (Manual Test Cases), bộ kiểm thử hồi quy (Regression Test Suites), kiểm chứng thiết kế Figma (Figma Design Validations) và cấu trúc báo cáo lỗi (Bug Reports).

## Mục Đích

Kỹ năng Test Plan Generator giúp các chuyên gia kiểm thử quy trình phần mềm tạo lập tài liệu nhanh chóng, ổn định và đầy đủ cấu trúc. Kỹ năng này giảm bớt các công việc lặp đi lặp lại về định dạng, đồng thời đảm bảo các tiêu chuẩn kiểm thử tốt nhất, bao phủ đầy đủ các khía cạnh kiểm thử và báo cáo lỗi nền tảng.

## Khi Nào Cần Sử Dụng

Bạn hãy gọi kỹ năng này khi cần:
- Tạo một kế hoạch kiểm thử toàn diện cho các tính năng hay đợt release mới.
- Tạo các test case thủ công (manual test case) với các hướng dẫn chi tiết từng bước.
- Xây dựng các bộ kiểm thử hồi quy (smoke, targeted, hoặc full regression).
- Khớp giao diện thực tế với bản thiết kế Figma.
- Tài liệu hóa các bug một cách rõ ràng.
- Thiết lập quy chuẩn kiểm thử cho nhóm.

### Cách Kích Hoạt

Kỹ năng này hoạt động theo cơ chế **kích hoạt rõ ràng (explicit triggering)** - phải được gọi bằng tên:

```
/test-plan-generator
test-plan-generator
use the skill test-plan-generator
```

## Các Bước Thực Hiện

Skill có 3 giai đoạn chính:

### 1. Phân Tích
- Phân tích yêu cầu hoặc tài liệu từ user
- Lựa chọn loại kiểm thử phù hợp
- Xem xét kỹ quy mô, độ rủi ro, và trường hợp biên (edge cases)

### 2. Tạo Tài Liệu
- Tạo tài liệu theo template chuẩn (xem SKILL.md)
- Áp dụng các chuẩn QA tốt nhất dựa trên Rule Test Case
- Tổ chức nội dung khoa học nhất

### 3. Kiểm Tra (Validate)
- Đối chiếu lại các dữ liệu có thiếu hay không
- Truy vết xem tất cả các requirement đã có Test case chưa

## Tính Năng Chính

1. **Test Plan (Kế hoạch test):** Xác định Scope, Môi trường, Kế hoạch, Nguy cơ rủi ro.
2. **Test Case (Bảng Test case):** Tách bạch rõ 2 mảng chính: Functional và Performance, liệt kê rõ dưới định dạng bảng (Markdown), bao trùm Positive, Negative và Edge Cases.
3. **Regression Suite (Bộ Regression Test):** Gợi ý cho người dùng tạo các luồng kiểm tra tổng thể (Smoke test, Targeted, Full).
4. **Figma Validation:** Giao tiếp với Figma MCP so khớp bản Code (nếu được trang bị link).
5. **Bug Report (Báo Cáo Lỗi):** Chuẩn cấu trúc Report cho bất kỳ đội ngũ phần mềm nào.

## Kết Quả Đầu Ra

Tất cả các định dạng được xuất bằng **Markdown** để dễ dàng kết hợp và copy vào các bộ quản lý Bug Tracker như:
- Jira, Linear, GitHub Issues
- Confluence, Notion
- TestRail, Zephyr

**"Kiểm thử chứng minh sự hiện diện của lỗi, chứ không thể chứng minh sự vắng mặt của nó."** - Edsger Dijkstra
