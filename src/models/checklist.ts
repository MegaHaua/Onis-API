import mongoose from 'mongoose'

const Checklist = mongoose.model('Checklist', new mongoose.Schema({
  name: String,
  code: String,
  description: String,
  evaluatedDate: String,
  programmingId: Number,
  status: String,
  items: [
    {
      categoryCode: String,
      category: String,
      code: String,
      name: String,
      isMandatory: Boolean,
      value: Boolean,
      order: Number
    }
  ],
  enabled: Boolean,
  createdAt: String,
  createdBy: Object,
  updatedAt: String,
  updatedBy: Object
}, { versionKey: 'schemaVersion' }))

export default Checklist
