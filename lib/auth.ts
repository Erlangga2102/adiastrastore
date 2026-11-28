const SALT = 'fc-mobile-adiastra-v1'
export const SESSION_COOKIE = 'admin_session'

export async function hashPassword(pw: string): Promise<string> {
  const data = new TextEncoder().encode(pw + SALT)
  const hash = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function verifySession(token: string | undefined): Promise<boolean> {
  if (!token) return false
  const pw = process.env.ADMIN_PASSWORD
  if (!pw) return false
  const expected = await hashPassword(pw)
  return token === expected
}
