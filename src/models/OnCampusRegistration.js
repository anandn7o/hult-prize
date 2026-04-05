import mongoose from 'mongoose'

const OnCampusRegistrationSchema = new mongoose.Schema({
  teamName: { type: String, required: true },
  members: [{
    name: String,
    email: String,
    phone: String
  }],
  ideaSummary: String,
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true })

export default mongoose.models.OnCampusRegistration || mongoose.model('OnCampusRegistration', OnCampusRegistrationSchema)

