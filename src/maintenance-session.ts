import { MAINTENANCE_BYPASS_MAX_AGE } from './maintenance'

const encoder = new TextEncoder()
const secret = () =>
  process.env.MAINTENANCE_PASSWORD || process.env.MAINTENANCE_BYPASS_TOKEN || ''
async function key() {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  )
}
export async function createMaintenanceSession(
  now = Date.now()
): Promise<string> {
  if (!secret()) throw new Error('Maintenance access is not configured')
  const expires = String(Math.floor(now / 1000) + MAINTENANCE_BYPASS_MAX_AGE)
  const signature = await crypto.subtle.sign(
    'HMAC',
    await key(),
    encoder.encode(expires)
  )
  return `${expires}.${Array.from(new Uint8Array(signature), byte => byte.toString(16).padStart(2, '0')).join('')}`
}
export async function verifyMaintenanceSession(
  value: string,
  now = Date.now()
): Promise<boolean> {
  if (!secret() || !/^\d{10}\.[a-f0-9]{64}$/.test(value)) return false
  const [expires, signature] = value.split('.')
  const seconds = Math.floor(now / 1000)
  if (
    Number(expires) <= seconds ||
    Number(expires) > seconds + MAINTENANCE_BYPASS_MAX_AGE
  )
    return false
  const bytes = Uint8Array.from(signature.match(/../g)!, part =>
    parseInt(part, 16)
  )
  return crypto.subtle.verify(
    'HMAC',
    await key(),
    bytes,
    encoder.encode(expires)
  )
}
