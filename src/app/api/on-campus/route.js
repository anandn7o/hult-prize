import { connectDB } from '@/lib/db'

import OnCampusRegistration from '@/models/OnCampusRegistration'

export async function POST(request) {
  try {
    await connectDB()
    const data = await request.json()
    
    // Save to database
    await OnCampusRegistration.create(data)
    
    return Response.json({ success: true, message: 'Team registered successfully!' })
  } catch (error) {
    return Response.json({ error: 'Failed to register team' }, { status: 500 })
  }
}

export async function GET() {
  try {
    await connectDB()
    const registrations = await OnCampusRegistration.find({}).sort({ createdAt: -1 }).lean()
    return Response.json(registrations)
  } catch (error) {
    return Response.json([], { status: 500 })
  }
}

