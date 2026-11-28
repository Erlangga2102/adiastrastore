import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'
export async function GET() {
 const store=await cookies()
 const valid=await verifySession(store.get(SESSION_COOKIE)?.value)
 return NextResponse.json({valid},{status:valid?200:401})
}
