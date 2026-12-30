---
trigger: always_on
description: Quy chuẩn kỹ thuật cho dự án Web Demo Vite + React + TypeScript + Tailwind CSS triển khai trên GitHub.
---

# QUY CHUẨN KỸ THUẬT FRONTEND

## 1. Stack & Cấu trúc
- **Stack:** Vite + React 18+ + TypeScript (`strict: true`) + Tailwind CSS + Lucide React (cho icon UI tối giản kết hợp SVG custom Đông–Tây).
- **Cấu trúc thư mục chuẩn:**
  - `src/components/layout/` — Header, Footer, EastWestDivider
  - `src/components/home/` — HeroSection, CategoryCards, EditorialMagazine, QuickToolsPanel, QaAccordion, VanXuongTimeline
  - `src/components/article/` — ArticleDrawer, ActionableBox, GlossaryTooltip, DualFilterBar
  - `src/components/tools/` — TarotTool, TrachNhatTool, BatTuTool, TuViDemoTool
  - `src/data/` — articles.ts, books.ts, qa.ts, credentials.ts, glossary.ts, tarotDeck.ts
  - `src/lib/` — esotericEngine.ts (thuật toán Can Chi, Ngũ Hành, Trạch Nhật, xáo bài Tarot)

## 2. Responsive & Hiệu năng
- Thiết kế chuẩn cho **Desktop (`1440px`)** và **Mobile (`390px`)** khớp với 2 khung hình trong Mockup A (trên mobile: 5 thẻ chuyên mục chia lưới 3 trên + 2 dưới căn giữa giống hệt mockup).
- Mọi ảnh trong `public/images/` phải tham chiếu qua `import.meta.env.BASE_URL` (hoặc đường dẫn tương đối an toàn) để không bị lỗi 404 khi deploy trên subpath `/tran-ly-na-web-demo/`.
- Không lưu bất kỳ API key, token hay secret nào trong mã nguồn.

## 3. Kiểm chứng trước khi hoàn tất Step
- Mọi chỉnh sửa code đều phải vượt qua `npx tsc --noEmit` và `npm run build` không lỗi.
