import { connectDB } from '@/lib/db'
import Magazine from '@/models/Magazine'
import { auth } from '@/lib/auth'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const magazine = await Magazine.findById(params.id).lean()
    if (!magazine) return Response.json({ error: 'Magazine not found' }, { status: 404 })
    return Response.json(magazine)
  } catch (error) {
    return Response.json({ error: 'Failed to fetch magazine' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB()
    const authorization = request.headers.get('authorization')
    if (!await auth(authorization)) return Response.json({ error: 'Unauthorized' }, { status: 401 })

    await Magazine.findByIdAndDelete(params.id)
    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error: 'Failed to delete magazine' }, { status: 500 })
  }
}

