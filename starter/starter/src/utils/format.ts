// Tệp TypeScript duy nhất của Ch03: các hàm định dạng dữ liệu để hiển thị.
// Kiểu giúp tsc báo lỗi TRƯỚC khi chạy, ví dụ gọi formatSeats(event) mà event thiếu capacity.
// Kiểm tra: npm run typecheck

/** Phần dữ liệu sự kiện cần để tính số chỗ — chỉ 2 trường, không cần cả EventDto. */
export interface SeatInfo {
  capacity: number;
  registeredCount: number;
}

/** Union type: tình trạng chỗ chỉ có thể là một trong ba chuỗi này. */
export type SeatStatus = 'available' | 'almost-full' | 'full';
/** Còn dưới 20% chỗ thì coi là "Sắp hết chỗ". */
const ALMOST_FULL_RATIO = 0.2;

/** "2026-10-17T00:30:00.000Z" → "07:30 Thứ Bảy, 17/10/2026" */
// TODO(ch3-T1): dùng Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', weekday, day, month, year, hour, minute })
  // Server lưu giờ UTC — phải hiển thị theo giờ Việt Nam.
  
  const dateTimeFormatter = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh', // Múi giờ Việt Nam
  weekday: 'long',              // Thứ trong tuần
  day: '2-digit',               // Ngày có 2 chữ số
  month: '2-digit',             // Tháng có 2 chữ số
  year: 'numeric',              // Năm
  hour: '2-digit',              // Giờ
  minute: '2-digit',            // Phút
});
export function formatDateTime(iso: string): string {
   return dateTimeFormatter.format(new Date(iso));
}
  
export function getSeatsLeft(seat: SeatInfo): number {
  // TODO(ch3-T1): số chỗ còn lại = capacity - registeredCount, không âm (Math.max)
  return Math.max(0, seat.capacity - seat.registeredCount);
}

export function getSeatStatus(seat: SeatInfo): SeatStatus {
  // TODO(ch3-T1): hết chỗ → 'full'; còn dưới 20% capacity → 'almost-full'; còn lại → 'available'
  // Nếu không còn chỗ thì trạng thái là full
   // Tính số chỗ còn lại bằng hàm getSeatsLeft()
  const left = getSeatsLeft(seat);

  // Hết chỗ → trạng thái full
  if (left === 0) return 'full';

  // Còn dưới 20% sức chứa → trạng thái almost-full
  if (left < seat.capacity * ALMOST_FULL_RATIO) return 'almost-full';

  // Các trường hợp còn lại → trạng thái available
  return 'available';
}

/** { capacity: 60, registeredCount: 48 } → "Còn 12/60 chỗ" */
export function formatSeats(seat: SeatInfo): string {
  // TODO(ch3-T1): hết chỗ → "Đã đủ 60 chỗ"; còn chỗ → "Còn 12/60 chỗ"
  // Nếu trạng thái là full thì hiển thị đã đủ chỗ
  if (getSeatStatus(seat) === 'full') {
    return `Đã đủ ${seat.capacity} chỗ`;
  }

  // Nếu chưa đầy thì hiển thị số chỗ còn lại / tổng sức chứa
  return `Còn ${getSeatsLeft(seat)}/${seat.capacity} chỗ`;
}
