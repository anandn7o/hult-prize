import mongoose from 'mongoose'

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: { type: Date, required: true },
  location: String,
  image: String,
  type: { type: String, enum: ['Workshop', 'Hackathon', 'Talk', 'Competition', 'Other'], default: 'Other' },
  registrationLink: String,
  isUpcoming: { type: Boolean, default: true },
}, { timestamps: true })

export default mongoose.models.Event || mongoose.model('Event', EventSchema)
