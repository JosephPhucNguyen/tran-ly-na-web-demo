# TRẦN LY NA — The Art of Esoteric Living (Web Demo)

Bản Web Demo xây dựng theo phong cách **East-West Sanctuary** (Mockup A: *Mystical East Asian Homepage*) với hệ màu 80/20 thống nhất cho 5 chuyên mục: **Văn Xương**, **Tàng Thư**, **Vấn Đáp**, **Tự Sự**, và **Ứng Dụng**.

## Tính năng chính
- **Trang chủ Responsive (Desktop & Mobile):** Hero thủy mặc Đông–Tây, 5 thẻ chuyên mục khung vòm (Desktop 5 cột, Mobile lưới 3+2), Bố cục Tạp chí, Góc Vấn Đáp Accordion, Dấu ấn Văn Xương Timeline và dải Footer tuyên ngôn.
- **Trải nghiệm đọc chuyên sâu:** Bộ lọc 2 tầng (Bộ môn & Vấn đề đời sống), **Glossary Tooltip** (giải thích 14 thuật ngữ Đông–Tây ngay trong bài), và khung **Ứng Dụng Thực Tế (Actionable Box)**.
- **4 Công cụ Huyền học Tương tác (Client-side):**
  1. Bài Tarot Thông Điệp (22 lá Major Arcana, rút 1 lá / trải 3 lá)
  2. Xem Ngày Tốt Xấu (Trạch Nhật & Can Chi theo Julian Day Number)
  3. Bát Tự Cân Bằng (Tứ Trụ Năm–Tháng–Ngày–Giờ & biểu đồ 5 hành)
  4. Lập Lá Số Tử Vi (Mô phỏng nhanh 4 cung cốt lõi)

## Chạy thử trên máy cá nhân
```bash
npm install
npm run dev
```

## Build Production
```bash
npm run build
npm run preview
```

## Chia sẻ cho người khác (Private Repository)
- Vào **Settings → Collaborators → Add people** để mời từng người xem mã nguồn.
- Nếu tài khoản dùng **GitHub Pro / Team**, có thể bật **Settings → Pages → Build and deployment: GitHub Actions** để nhận URL live (có tùy chọn công khai hoặc giới hạn người được mời).
- Nếu tài khoản dùng **GitHub Free**, có thể kết nối trực tiếp repo Private này vào **Cloudflare Pages** hoặc **Vercel** (miễn phí) để có link demo ẩn gửi cho người cần xem mà vẫn giữ mã nguồn ở chế độ Private.
