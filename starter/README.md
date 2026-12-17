# EduHub Web — Chương 04 (Starter đã hoàn thiện)

Dự án thực hành môn **IN4529 — Lập trình Front End**: xây dựng EduHub Web thành SPA React (Single Page Application — ứng dụng một trang), giao diện theo Chương 02.

## Trạng thái hoàn thành

- **T1:** Component `EventCard` hiển thị thông tin, trạng thái và liên kết đến trang chi tiết sự kiện.
- **T2:** `EventList` hiển thị danh sách dạng lưới; trang chủ lấy 3 sự kiện sắp tới gần nhất.
- **T3:** React Router với `NavLink`, trang chi tiết sự kiện và trang 404.
- **T4:** Tìm kiếm, lọc theo câu lạc bộ, ẩn/hiện sự kiện đã qua; dữ liệu lọc được tính trực tiếp khi render.
- **T5:** Form đăng ký dùng `useActionState` và `useFormStatus`, kiểm tra dữ liệu, chống trùng email và lưu vào `localStorage`.
- **T6:** Dark mode qua Context, lưu lựa chọn và đồng bộ lên phần tử `<html>`.
- **T7 (thử thách):** Đồng bộ bộ lọc tên và câu lạc bộ với query string `?q=...&club=...`; có thể mở lại URL đã lọc và dùng nút Back để quay về bộ lọc trước.

## Công nghệ và yêu cầu

- Node.js: khuyến nghị **24 LTS** (hoặc bản Node 22 mới, tối thiểu 22.22.2 để đáp ứng engine của các gói hiện tại).
- npm: phiên bản 10 trở lên.
- Vite 8, React 19, TypeScript 6, React Router 8, Tailwind CSS 4, Vitest và Testing Library.

## Cài đặt và chạy

Mở Terminal tại thư mục `starter`, sau đó chạy:

```bash
npm install
npm run dev
```

Mở địa chỉ mà Vite hiển thị (thường là `http://localhost:5173`).

## Các lệnh kiểm tra

```bash
npm run lint       # Kiểm tra quy tắc code
npm run typecheck  # Kiểm tra kiểu TypeScript
npm test           # Chạy bộ kiểm thử
npm run build      # Đóng gói ứng dụng vào dist/
npm run preview    # Xem bản build
```

## Cấu trúc chính

```text
starter/
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── app/          # Router, layout và Theme Context
    ├── assets/       # Hình SVG
    ├── components/   # EventCard, EventList, SearchBar, ClubFilter...
    ├── data/         # Dữ liệu JSON về câu lạc bộ và sự kiện
    ├── lib/          # Hàm lọc sự kiện, định dạng giờ và xử lý đăng ký
    ├── pages/        # Trang chủ, sự kiện, chi tiết, câu lạc bộ, đăng ký, 404
    └── test/         # Cấu hình kiểm thử
```

Dữ liệu câu lạc bộ và sự kiện đang dùng JSON tĩnh; Chương 04 chưa gọi API. Không đưa `node_modules/` hoặc `dist/` lên GitHub.
