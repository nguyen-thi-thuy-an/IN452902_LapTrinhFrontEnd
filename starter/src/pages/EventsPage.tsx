import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { ClubFilter } from '../components/ClubFilter'
import { EventList } from '../components/EventList'
import { PageContainer } from '../components/PageContainer'
import { SearchBar } from '../components/SearchBar'
import { clubs, events } from '../data'
import { filterEvents } from '../lib/events'

export function EventsPage() {
  // Bộ lọc tên và CLB lấy trực tiếp từ URL để có thể chia sẻ/mở lại kết quả.
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const clubId = searchParams.get('club') ?? ''
  const setFilterParam = (key: 'q' | 'club', value: string) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value.trim()) next.set(key, value)
        else next.delete(key)
        return next
      },
      // Gõ từ khóa không tạo một mục lịch sử cho từng ký tự.
      // Chọn CLB vẫn tạo mục mới để nút Back khôi phục bộ lọc trước đó.
      { replace: key === 'q' },
    )
  }

  // Checkbox và mốc thời gian không thuộc phần đồng bộ URL của T7.
  const [includePast, setIncludePast] = useState(false)
  const [now] = useState(() => new Date())

  // Dữ liệu suy ra: tính lại mỗi lần render từ state — KHÔNG useState, KHÔNG useEffect.
  // React Compiler tự nhớ kết quả nên không cần useMemo.
  const visibleEvents = filterEvents(events, { query, clubId, includePast }, now)

  return (
    <PageContainer>
      <h1>Lịch sự kiện</h1>
      <p className="mt-3 mb-8 max-w-[60ch] text-lg text-ink-muted">
        Học kỳ I, năm học 2026–2027. Sự kiện có nhãn <strong>Sắp hết chỗ</strong> chỉ còn dưới 20% số chỗ —
        đăng ký sớm nhé.
      </p>

      <div role="search" className="mb-6 grid gap-4 rounded-md border border-line bg-surface p-4 sm:grid-cols-[2fr_1fr]">
        <SearchBar value={query} onChange={(value) => setFilterParam('q', value)} />
        <ClubFilter clubs={clubs} value={clubId} onChange={(value) => setFilterParam('club', value)} />
        <label className="flex items-center gap-2 sm:col-span-2">
          <input
            type="checkbox"
            checked={includePast}
            onChange={(e) => setIncludePast(e.target.checked)}
            className="size-4.5 accent-primary"
          />
          Hiện cả sự kiện đã diễn ra
        </label>
      </div>

      <p role="status" className="mb-4 text-sm text-ink-muted">
        Tìm thấy {visibleEvents.length} sự kiện
      </p>
      <EventList events={visibleEvents} now={now} />
    </PageContainer>
  )
}
