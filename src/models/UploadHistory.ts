import mongoose, { Schema, Document } from 'mongoose';

export interface IUploadHistory extends Document {
  uploadedBy: mongoose.Types.ObjectId;
  fileName: string;
  totalRecords: number;
  successfulRecords: number;
  failedRecords: number;
  duplicatesSkipped: number;
  status: 'completed' | 'failed' | 'processing';
  uploadErrors: string[];
  uploadedAt: Date;
}

const UploadHistorySchema: Schema = new Schema({
  uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  totalRecords: { type: Number, default: 0 },
  successfulRecords: { type: Number, default: 0 },
  failedRecords: { type: Number, default: 0 },
  duplicatesSkipped: { type: Number, default: 0 },
  status: { type: String, enum: ['completed', 'failed', 'processing'], default: 'processing' },
  uploadErrors: [{ type: String }],
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.models.UploadHistory || mongoose.model<IUploadHistory>('UploadHistory', UploadHistorySchema);
