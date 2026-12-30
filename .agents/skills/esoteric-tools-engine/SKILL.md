---
name: esoteric-tools-engine
description: Quy trình xây dựng và kiểm thử thuật toán client-side cho 4 công cụ huyền học demo (Tarot, Trạch Nhật, Bát Tự Cân Bằng, Lập Lá Số Tử Vi).
---

# Skill: Esoteric Tools Engine

## Mục tiêu
Cung cấp trải nghiệm tương tác thực tế, có cơ sở học thuật cơ bản và hiển thị kết quả trang trọng (Serif) cho 4 công cụ trong khu vực **Ứng Dụng**.

## Quy trình thực hiện
1. **Bài Tarot Thông Điệp:**
   - Bộ dữ liệu tối thiểu 22 lá Major Arcana tiếng Việt (tên lá, nguyên tố, từ khóa, thông điệp xuôi/ngược, gợi ý hành động trong ngày).
   - Dùng thuật toán Fisher–Yates để xáo bài và rút 1 lá (Thông điệp ngày mới) hoặc 3 lá (Tình huống · Cốt lõi · Hướng đi) không trùng lặp.
2. **Xem Ngày Tốt Xấu (Trạch Nhật nhanh):**
   - Tính Thiên Can – Địa Chi của ngày dương lịch nhập vào dựa trên công thức Julian Day Number (JDN) chuẩn xác.
   - Suy ra Ngũ Hành nạp âm cơ bản, trực ngày tham khảo, danh sách việc nên làm / nên tránh và lời khuyên ứng dụng thực tế.
3. **Bát Tự Cân Bằng & Lập Lá Số Tử Vi (Demo):**
   - Từ ngày, tháng, năm, giờ sinh dương lịch: tính trụ Năm/Tháng/Ngày/Giờ theo Can Chi cơ bản, thống kê tỷ lệ 5 hành (Kim, Mộc, Thủy, Hỏa, Thổ).
   - Hiển thị biểu đồ cân bằng Ngũ Hành trực quan + phân tích hành vượng/khuyết và gợi ý điều hòa lối sống (màu sắc, nhịp sinh học, không gian sống).
4. **Kiểm thử (Unit Test):** Viết test kiểm tra JDN Can Chi cho các mốc ngày đã biết, đảm bảo rút 3 lá Tarot không bao giờ trùng nhau, và xử lý an toàn khi người dùng nhập ngày không hợp lệ.
