import mongoose, { Schema, Document } from 'mongoose';

export interface IAttendance extends Document {
  studentId: mongoose.Types.ObjectId;
  totalDays: number;
  presentDays: number;
  lastUpdated: Date;
}

const AttendanceSchema: Schema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  totalDays: { type: Number, required: true },
  presentDays: { type: Number, required: true },
  lastUpdated: { type: Date, default: Date.now },
});

export default mongoose.models.Attendance || mongoose.model<IAttendance>('Attendance', AttendanceSchema);
