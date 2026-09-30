import { createHash, timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import {
  MAINTENANCE_BYPASS_COOKIE,
  MAINTENANCE_BYPASS_MAX_AGE
} from '@/src/maintenance'
import { createMaintenanceSession } from '@/src/maintenance-session'

export const runtime = 'nodejs'
// A bounded, per-process limiter. Deployment-level rate limits can supplement this.
const attempts = new Map<string, { count: number; until: number }>()
const WINDOW_MS = 15 * 60 * 1000
function result(status: number, error?: string) {
  return NextResponse.json(error ? { error } : { ok: true }, {
    status,
    headers: { 'Cache-Control': 'no-store' }
  })
}
export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== request.nextUrl.origin)
    return result(403, 'forbidden')
  if (!request.headers.get('content-type')?.includes('application/json'))
    return result(415, 'invalid')
  const password = process.env.MAINTENANCE_PASSWORD
  if (!password) return result(503, 'unavailable')
  const now = Date.now()
  for (const [key, value] of Array.from(attempts))
    if (value.until <= now) attempts.delete(key)
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local'
  const previous = attempts.get(ip)
  if (previous && previous.count >= 5) {
    const response = result(429, 'limited')
    response.headers.set(
      'Retry-After',
      String(Math.ceil((previous.until - now) / 1000))
    )
    return response
  }
  if (!previous && attempts.size >= 10000) return result(429, 'limited')
  let supplied: unknown
  try {
    if (Number(request.headers.get('content-length') || 0) > 2048)
      return result(413, 'invalid')
    const body = await request.text()
    if (body.length > 2048) return result(413, 'invalid')
    supplied = JSON.parse(body).password
  } catch {
    return result(400, 'invalid')
  }
  if (typeof supplied !== 'string' || supplied.length > 256)
    return result(400, 'invalid')
  const hash = (value: string) => createHash('sha256').update(value).digest()
  if (!timingSafeEqual(hash(supplied), hash(password))) {
    attempts.set(ip, {
      count: (previous?.count || 0) + 1,
      until: previous?.until || now + WINDOW_MS
    })
    return result(401, 'incorrect')
  }
  attempts.delete(ip)
  const response = result(200)
  response.cookies.set(
    MAINTENANCE_BYPASS_COOKIE,
    await createMaintenanceSession(),
    {
      httpOnly: true,
      secure: request.nextUrl.protocol === 'https:',
      sameSite: 'lax',
      path: '/',
      maxAge: MAINTENANCE_BYPASS_MAX_AGE
    }
  )
  return response
}
