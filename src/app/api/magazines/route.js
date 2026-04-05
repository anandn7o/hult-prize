import { connectDB } from '@/lib/db'
import Magazine from '@/models/Magazine'
import { auth } from '@/lib/auth'

export async function GET() {
  try {
    await connectDB()
    const magazines = await Magazine.find({}).sort({ date: -1 }).lean()
    return Response.json(magazines)
  } catch (error) {
    return Response.json({ error: 'Failed to fetch magazines' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const authorization = request.headers.get('authorization')
    if (!await auth(authorization)) return Response.json({ error: 'Unauthorized' }, { status: 401 })

    const data = await request.json()
    const magazine = new Magazine(data)
    await magazine.save()
    return Response.json(magazine, { status: 201 })
  } catch (error) {
    return Response.json({ error: 'Failed to create magazine' }, { status: 500 })
  }
}

