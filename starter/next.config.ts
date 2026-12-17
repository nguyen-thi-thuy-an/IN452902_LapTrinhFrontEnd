import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Cache Components: dữ liệu mặc định lấy lúc request; muốn lưu cache thì ghi rõ 'use cache'
  cacheComponents: true,
  // T7 challenge: cache CLB lâu hơn danh sách sự kiện vì thông tin CLB ít thay đổi.
  cacheLife: {
    clubDirectory: {
      stale: 300, // 5 phút: client dùng dữ liệu cache tức thì
      revalidate: 3600, // 1 giờ: server làm mới nền khi có request
      expire: 86400, // 1 ngày: không để dữ liệu CLB cũ tồn tại quá lâu
    },
  },
  partialPrefetching: true,
  // React Compiler: tự memo component (giống Ch04–05)
  reactCompiler: true,
  // Tailwind CSS v4 chạy như loader của Turbopack (cấu hình do create-next-app sinh ra)
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
