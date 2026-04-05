import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import Contact from '@/models/Contact'

export async function POST(req) {
  try {
    const body = await req.json()
    const { name, email, subject, message } = body
    if (!name || !email || !message) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    await connectDB()
    await Contact.create({ name, email, subject, message })
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
