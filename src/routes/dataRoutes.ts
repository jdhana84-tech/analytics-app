import express from 'express';
import multer from 'multer';
import path from 'path';
import { uploadStudentData, validateStudentData, confirmStudentUpload, getUploadHistory } from '../controllers/dataController';
import { protect, teacherOrAdmin } from '../middleware/authMiddleware';

const router = express.Router();

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Ensure uploads directory exists
    const dir = 'uploads/';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
import fs from 'fs';

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.csv' && ext !== '.xlsx' && ext !== '.xls') {
      return cb(new Error('Only CSV or Excel files are allowed'));
    }
    cb(null, true);
  }
});

router.post('/upload-students', protect, teacherOrAdmin, upload.single('file'), uploadStudentData);
router.post('/validate-students', protect, teacherOrAdmin, upload.single('file'), validateStudentData);
router.post('/confirm-upload', protect, teacherOrAdmin, confirmStudentUpload);
router.get('/upload-history', protect, teacherOrAdmin, getUploadHistory);

export default router;
