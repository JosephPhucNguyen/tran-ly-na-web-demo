---
name: visual-qa-audit
description: Quy trình kiểm định trực quan và chức năng trên trình duyệt thực tế cho cả Desktop và Mobile.
---

# Skill: Visual & Functional QA Audit

## Quy trình kiểm định
1. Khởi chạy bản build preview (`npm run preview` hoặc `npm run dev`).
2. Dùng `browser` subagent mở trang ở 2 kích thước chuẩn:
   - **Desktop:** `1440×900`
   - **Mobile:** `390×844`
3. Kiểm tra lần lượt:
   - Không có lỗi `console.error` hay tài nguyên `404` (ảnh, font).
   - Font tiếng Việt (`Cormorant Garamond` / `Lora` và `Be Vietnam Pro`) hiển thị chuẩn dấu, không rơi về font hệ thống.
   - Đối chiếu bố cục và sắc độ với Mockup A (`Trần Ly Na_ Mystical East Asian Homepage.png`).
   - Thử tương tác: Bộ lọc 2 tầng (Bộ môn + Vấn đề đời sống), mở bài viết + rê chuột Glossary Tooltip, mở/đóng Vấn Đáp Accordion, bấm dùng thử cả 4 Công cụ Huyền học.
4. Xuất báo cáo vào artifact `visual_qa_report.md` kèm ảnh chụp thực tế.
