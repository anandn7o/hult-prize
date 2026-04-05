import { NextResponse } from 'next/server'
import { createSession } from '@/lib/auth'

export async function POST(req) {
  const { username, password } = await req.json()
  if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
    await createSession({ username, isAdmin: true })
    return NextResponse.json({ ok: true })
  }
  return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
}
