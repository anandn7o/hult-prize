import mongoose from 'mongoose'

const CoreTeamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  bio: String,
  image: String,
  linkedin: String,
  twitter: String,
  email: String,
  order: { type: Number, default: 0 },
}, { timestamps: true })

export default mongoose.models.CoreTeam || mongoose.model('CoreTeam', CoreTeamSchema)

