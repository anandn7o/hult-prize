import mongoose from 'mongoose'

const TeamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  wing: { 
    type: String, 
    enum: ['core', 'technical', 'marketing', 'sponsorship', 'events', 'outreach', 'general'], 
    default: 'general' 
  },
  bio: String,
  image: String,
  hidePhoto: { type: Boolean, default: false },
  linkedin: String,
  twitter: String,
  email: String,
  order: { type: Number, default: 0 },
}, { timestamps: true })

export default mongoose.models.Team || mongoose.model('Team', TeamSchema)
