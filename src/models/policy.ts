import mongoose, { Schema, type Document } from 'mongoose'

export interface IPolicy extends Document {
  name: string
  description?: string
  effect: 'allow' | 'deny'
  appliesTo: string[]
  actions: Record<string, { expression: string, value: any }>
  subjects: Record<string, { expression: string, value: any }>
  resource: Record<string, { expression: string, value: any }>
  context: Record<string, { expression: string, value: any }>
  createdAt: Date
  updatedAt: Date
}

const PolicySchema = new Schema<IPolicy>({
  name: { type: String, required: true, unique: true },
  description: { type: String },
  effect: { type: String, enum: ['allow', 'deny'], required: true },
  appliesTo: [{ type: String, required: true }],
  actions: { type: Schema.Types.Mixed, required: true },
  subjects: { type: Schema.Types.Mixed, required: true },
  resource: { type: Schema.Types.Mixed, required: true },
  context: { type: Schema.Types.Mixed, required: true }
}, {
  timestamps: true
})

export const PolicyModel = mongoose.model<IPolicy>('Policy', PolicySchema)
