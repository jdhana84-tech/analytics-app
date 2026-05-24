import mongoose, { Schema, Document } from 'mongoose';

export interface IMark extends Document {
  studentId: mongoose.Types.ObjectId;
  subject: string;
  marks: number;
  maxScore: number;
  teacherId: mongoose.Types.ObjectId;
  date: Date;
}

const MarkSchema: Schema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  marks: { type: Number, required: true },
  maxScore: { type: Number, default: 100 },
  teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
});

export default mongoose.models.Mark || mongoose.model<IMark>('Mark', MarkSchema);
