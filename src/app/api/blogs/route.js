import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import Blog from '@/models/Blog'
import { requireAdmin } from '@/lib/auth'

export async function GET() {
  await connectDB()
  const blogs = await Blog.find({ published: true }).sort({ createdAt: -1 }).lean()
  return NextResponse.json(blogs)
}

export async function POST(req) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  // Auto-generate slug from title
  if (!body.slug && body.title) {
    body.slug = body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  }
  await connectDB()
  const blog = await Blog.create(body)
  return NextResponse.json(blog, { status: 201 })
}
