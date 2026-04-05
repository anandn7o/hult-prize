import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import Blog from '@/models/Blog'
import { requireAdmin } from '@/lib/auth'

export async function GET(_, { params }) {
  await connectDB()
  const blog = await Blog.findOne({ slug: params.id }).lean()
  if (!blog) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(blog)
}

export async function PUT(req, { params }) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  await connectDB()
  const blog = await Blog.findByIdAndUpdate(params.id, body, { new: true })
  return NextResponse.json(blog)
}

export async function DELETE(_, { params }) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  await Blog.findByIdAndDelete(params.id)
  return NextResponse.json({ ok: true })
}
