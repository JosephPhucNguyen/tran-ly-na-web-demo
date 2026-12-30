---
name: esoteric-ui-builder
description: Quy trình thiết kế và lập trình UI component phong cách East-West Sanctuary (Mockup A) cho web Trần Ly Na.
---

# Skill: Esoteric UI Builder

## Mục tiêu
Xây dựng các thành phần giao diện mang tinh thần *Mystical East Asian* giao thoa *Modern Esoteric Editorial* sạch sẽ, giàu thẩm mỹ và nhất quán với hệ màu 80/20.

## Quy trình thực hiện
1. **Kiểm tra token trước khi code:** Chỉ sử dụng biến CSS/Tailwind đã khai báo trong `design_system_spec.md` (`bg-paper`, `bg-warm`, `ink-primary`, `gold-muted`, và 5 màu accent chuyên mục).
2. **Dựng khung hình đặc trưng:**
   - Thẻ 5 chuyên mục: dùng SVG/CSS khung vòm cổ điển phía trên ảnh minh họa, viền đôi vàng đồng `1px`, nút mũi tên tròn căn giữa ở đáy.
   - Dấu phân cách Đông–Tây (`EastWestDivider`): SVG gồm Trăng khuyết (trái) · Chấm tròn tâm điểm · Biểu tượng Thái Cực / Hào Dịch (phải) nối bằng đường kẻ vàng đồng mờ.
3. **Trình đọc bài chuyên sâu:**
   - `GlossaryTooltip`: gạch chân nét chấm vàng đồng dưới thuật ngữ; rê chuột (desktop) hoặc chạm (mobile) hiện popover giấy ngà giải thích ngắn gọn.
   - `ActionableBox`: khung viền kép màu nhấn của chuyên mục, chia 3 mục rõ ràng (*Góc nhìn thực tế*, *Lời khuyên hành động*, *Câu hỏi tự vấn*).
4. **Kiểm tra Responsive:** Đảm bảo layout Mobile (`390px`) hiển thị đúng nhịp Mockup A (Hero gọn gàng -> CTA đỏ chu sa -> Lưới 5 thẻ 3+2 -> Bài viết nổi bật -> Công cụ nhanh).
