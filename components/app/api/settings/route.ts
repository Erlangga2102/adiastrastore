import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'
import { getSettings, saveSettings } from '@/lib/store'

export async function GET() {
  return NextResponse.json(await getSettings())
}

export async function POST(req: Request) {
  const c = await cookies()
  if (!(await verifySession(c.get(SESSION_COOKIE)?.value))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const body = await req.json().catch(() => ({}))
  const current = await getSettings()
  const next = {
    siteName: typeof body.siteName === 'string' && body.siteName.trim() ? body.siteName.trim() : current.siteName,
    waNumber: typeof body.waNumber === 'string' && body.waNumber.trim() ? body.waNumber.trim() : current.waNumber,
    waChannel: typeof body.waChannel === 'string' && body.waChannel.trim() ? body.waChannel.trim() : current.waChannel,
  }
  await saveSettings(next)
  return NextResponse.json(next)
}
