# EduHub Web — Ch06 (hoàn thiện)

Bài thực hành chương 6 môn **IN4529 — Lập trình Front End**: chuyển EduHub Web sang **Next.js 16 App Router** — trang công khai render trên server (SEO), Cache Components, Server Action, đăng nhập bằng cookie httpOnly, BFF, `proxy.ts`, test e2e Playwright, CI GitHub Actions và deploy Vercel.

Dự án đã được hoàn thiện theo các nhiệm vụ T1–T6: serverFetch, Cache Components cho trang sự kiện, SEO trang chi tiết, đăng nhập bằng Server Action và cookie httpOnly, proxy bảo vệ route, BFF, Server Action tạo sự kiện, CI và cấu hình sẵn sàng deploy Vercel. Phần thử thách T7 cũng được bổ sung bằng cache profile riêng `clubDirectory` cho dữ liệu câu lạc bộ.

## Yêu cầu

- Node.js ≥ 22.22.2 (khuyên dùng Node.js 24.15.0 trở lên), npm ≥ 10. Một số dependency trong lockfile yêu cầu các bản vá Node mới hơn 22.16.
- Tài khoản GitHub và Vercel (đăng nhập Vercel bằng GitHub) cho phần deploy.

## Chạy

```bash
npm install
npm run api          # cửa sổ 1: mock API ở http://localhost:4000
npm run dev          # cửa sổ 2: http://localhost:3000
```

Tài khoản: `sv1@dthu.edu.vn / Member@123`, `admin@dthu.edu.vn / Admin@123`. Tài liệu API: `mock-api/README.md`.

| Lệnh | Việc |
|---|---|
| `npm run dev` | Máy chủ phát triển (Turbopack) |
| `npm run build` | Build production (không cần mock API đang chạy) |
| `npm start` | Chạy bản đã build ở cổng 3000 |
| `npm run api` | Mock API |
| `npm run lint` | ESLint |
| `npm run typecheck` | `next typegen` + `tsc --noEmit` |
| `npm test` | Vitest (không cần mock API) |
| `npm run e2e` | Playwright — chạy `npm run build` trước; lần đầu thêm `npx playwright install chromium` |

Bộ kiểm thử Vitest và Playwright được giữ nguyên từ Starter để kiểm tra các chức năng đã hoàn thiện.

## Các nhiệm vụ đã hoàn thiện

- **T1:** `serverFetch` dùng fetch phía server, ghép query, Bearer token, timeout và chuẩn hóa lỗi bằng `toApiError`.
- **T2:** `getEvents` dùng `'use cache'`, trang `/events` đọc bộ lọc trong `<Suspense>` và render kết quả phía server.
- **T3:** Trang chi tiết dùng `getEvent`, `notFound()` và `generateMetadata` với Open Graph.
- **T4:** Đăng nhập/đăng xuất bằng Server Action, token trong cookie `httpOnly`; `proxy.ts` bảo vệ trang thành viên và quản trị.
- **T5:** BFF chuyển tiếp request cùng origin, gắn token từ cookie, giữ query/status/body và làm mới cache sau đăng ký.
- **T6:** Admin tạo sự kiện bằng Server Action; có workflow CI GitHub Actions và hướng dẫn deploy Vercel.
- **T7 (challenge):** Cache profile `clubDirectory` riêng: `stale` 5 phút, `revalidate` 1 giờ, `expire` 1 ngày. Dữ liệu CLB thay đổi ít hơn danh sách sự kiện nên có thể cache dài hơn; profile được khai báo trong `next.config.ts` và dùng trong `getClubs`.

## Quy tắc của chương

- Trang công khai là **Server Component** (không `'use client'`). Chỉ phần tương tác mới là Client Component.
- Dữ liệu theo request (`searchParams`, `cookies()`, `new Date()`) đọc **bên trong** `<Suspense>` hoặc sau `await connection()` — nếu không, `next build` báo lỗi "blocking route".
- Token chỉ nằm trong cookie **httpOnly**. Trình duyệt chỉ gọi `/api/...` của chính Next (BFF), không gọi thẳng cổng 4000.
- Dùng `proxy.ts` (Next 16), **không** dùng `middleware.ts`.

## Cấu trúc

```
starter/
├── .github/workflows/ci.yml     # lint → typecheck → vitest → build → playwright
├── e2e/                         # events.spec (T2, T3), member.spec (T4, T5), admin.spec (T6)
├── mock-api/                    # không sửa
├── next.config.ts · playwright.config.ts · vitest.config.ts
└── src/
    ├── proxy.ts                 # T4
    ├── app/
    │   ├── (public)/events/page.tsx        # T2
    │   ├── (public)/events/[id]/page.tsx   # T3
    │   ├── api/[...path]/route.ts          # T5 (BFF)
    │   └── …                               # các trang còn lại đã xong
    ├── features/
    │   ├── auth/actions.ts      # T4
    │   ├── events/api/events.server.ts     # T2, T3
    │   ├── events/actions.ts    # T6
    │   └── …                    # dto, model từ Ch05; clubs, registrations hoàn chỉnh
    └── shared/api/server-fetch.ts          # T1
```

## Deploy lên Vercel

1. Đẩy repo lên GitHub, đợi CI xanh.
2. Vercel → *Add New Project* → chọn repo (Next.js tự nhận).
3. *Environment Variables*: `API_URL` = URL mock API công khai giảng viên cung cấp.
4. Deploy, rồi ghi link vào mục "Link deploy" ở cuối README này.

## Nộp bài

Chép thư mục `starter/` thành repo mới **`EduHubWeb-Ch06-<MSSV>`** (public; `.github/` nằm ở gốc repo để CI chạy), commit ≥ 5 lần với message rõ nghĩa. Trước khi nộp chạy:

```bash
npm run lint && npm run typecheck && npm test && npm run build && npx playwright test
```

Không đưa `node_modules/`, `.next/`, `test-results/`, `playwright-report/`, `.env.local` lên GitHub (đã có trong `.gitignore`).

## Link deploy

- Vercel: _(điền link)_
