import mongoose, { Schema, Document } from 'mongoose';

export interface IAssignment extends Document {
  title: string;
  description: string;
  deadline: Date;
  teacherId: mongoose.Types.ObjectId;
  subject: string;
}

const AssignmentSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  deadline: { type: Date, required: true },
  teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
});

export default mongoose.models.Assignment || mongoose.model<IAssignment>('Assignment', AssignmentSchema);
