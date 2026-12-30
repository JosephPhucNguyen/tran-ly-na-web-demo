---
name: github-pages-deploy
description: Quy trình khởi tạo GitHub Private Repository tran-ly-na-web-demo, cấu hình GitHub Actions và triển khai thử nghiệm.
---

# Skill: GitHub Private Repo & Demo Deploy

## Quy trình thực hiện
1. Kiểm tra trạng thái đăng nhập `gh auth status` và loại gói tài khoản GitHub (`gh api user --jq '.plan.name'`).
2. Cấu hình `vite.config.ts` với `base: '/tran-ly-na-web-demo/'` (hoặc cấu hình linh hoạt qua env `VITE_BASE_PATH`).
3. Tạo `.github/workflows/deploy.yml` tự động cài dependencies, chạy `npm run build` và deploy `dist/` lên GitHub Pages.
4. Khởi tạo git, tạo commit sạch (không commit `node_modules`, `.DS_Store`, file bí mật), tạo repo **Private** tên `tran-ly-na-web-demo` qua `gh repo create tran-ly-na-web-demo --private --source=. --push`.
5. Kích hoạt GitHub Pages (nếu tài khoản hỗ trợ Pages trên Private repo); nếu tài khoản là GitHub Free không cho bật Pages trên Private repo, thông báo rõ ràng và đưa hướng dẫn 1 chạm để share qua Collaborator / Cloudflare Pages / Vercel mà vẫn giữ repo Private.
6. Ghi nhận URL repo, URL demo và cách mời người xem (Settings -> Collaborators) vào artifact `walkthrough.md`.
