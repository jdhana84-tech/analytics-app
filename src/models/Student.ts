import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
  userId: mongoose.Types.ObjectId;
  department: string;
  semester: number;
  studentId: string;
  attendancePercentage: number;
}

const StudentSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  department: { type: String, required: true },
  semester: { type: Number, required: true },
  studentId: { type: String, required: true, unique: true },
  attendancePercentage: { type: Number, default: 0 },
});

export default mongoose.models.Student || mongoose.model<IStudent>('Student', StudentSchema);
