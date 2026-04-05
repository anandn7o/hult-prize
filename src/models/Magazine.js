import mongoose from 'mongoose'

const MagazineSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: String,
  date: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  pdfFile: String, // base64 or public URL
  coverPhoto: String,
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.Magazine || mongoose.model('Magazine', MagazineSchema)

