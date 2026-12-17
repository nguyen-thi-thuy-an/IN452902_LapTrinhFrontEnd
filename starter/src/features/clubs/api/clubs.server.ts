import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { z } from 'zod'
import { serverFetch } from '../../../shared/api/server-fetch'
import { clubDtoSchema } from '../dto/club.dto'
import { toClub, type Club } from '../model/club'

// Thông tin câu lạc bộ ít thay đổi nên dùng cache profile riêng clubDirectory (T7 challenge).
// Cache có thể được xoá bằng tag 'clubs' khi dữ liệu câu lạc bộ được cập nhật.
export async function getClubs(): Promise<Club[]> {
  'use cache'
  cacheLife('clubDirectory')
  cacheTag('clubs')
  const dtos = await serverFetch('/api/clubs', z.array(clubDtoSchema))
  return dtos.map(toClub)
}
