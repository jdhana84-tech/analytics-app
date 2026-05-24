import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import User from '../models/User';
import Student from '../models/Student';
import UploadHistory from '../models/UploadHistory';
import { parseCSV, parseExcel } from '../utils/fileParser';
import bcrypt from 'bcryptjs';

interface AuthRequest extends Request {
  user?: any;
}

export const validateStudentData = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const extension = path.extname(req.file.originalname).toLowerCase();
    
    let rawData: any[] = [];
    if (extension === '.csv') {
      rawData = await parseCSV(filePath);
    } else if (extension === '.xlsx' || extension === '.xls') {
      rawData = parseExcel(filePath);
    }

    const validatedData = [];
    const summary = {
      total: rawData.length,
      valid: 0,
      invalid: 0,
      duplicates: 0
    };

    const emails = new Set();
    const studentIds = new Set();

    for (const row of rawData) {
      const validation: any = {
        data: row,
        errors: [],
        status: 'valid'
      };

      const { name, email, studentId, department, semester } = row;

      if (!name || !email || !studentId || !department || !semester) {
        validation.errors.push('Missing required fields');
        validation.status = 'invalid';
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email && !emailRegex.test(email)) {
        validation.errors.push('Invalid email format');
        validation.status = 'invalid';
      }

      if (email && emails.has(email)) {
        validation.errors.push('Duplicate email in file');
        validation.status = 'invalid';
      }
      if (email) emails.add(email);

      if (studentId && studentIds.has(studentId)) {
        validation.errors.push('Duplicate Student ID in file');
        validation.status = 'invalid';
      }
      if (studentId) studentIds.add(studentId);

      // Database check for duplicates
      if (validation.status === 'valid') {
        const existingUser = await (User as any).findOne({ email } as any);
        const existingStudent = await (Student as any).findOne({ studentId } as any);

        if (existingUser || existingStudent) {
          validation.isDuplicate = true;
          summary.duplicates++;
        }
      }

      if (validation.status === 'valid') {
        summary.valid++;
      } else {
        summary.invalid++;
      }

      validatedData.push(validation);
    }

    // Keep the file temporarily or just send the data back
    // For this implementation, we'll send data back and user submits the confirmed list
    fs.unlinkSync(filePath);

    res.json({
      fileName: req.file.originalname,
      data: validatedData,
      summary
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const confirmStudentUpload = async (req: AuthRequest, res: Response) => {
  const { data, fileName, action = 'overwrite' } = req.body; // action: 'skip', 'overwrite'

  const history = await UploadHistory.create({
    uploadedBy: req.user._id,
    fileName,
    totalRecords: data.length,
    status: 'processing'
  });

  const results = {
    total: data.length,
    success: 0,
    failed: 0,
    duplicatesSkipped: 0,
    errors: [] as string[]
  };

  const defaultPassword = await bcrypt.hash('student123', 10);

  for (const item of data) {
    try {
      const { name, email, studentId, department, semester } = item;

      // Duplicate handling if specified
      if (action === 'skip') {
        const dupUser = await (User as any).findOne({ email } as any);
        const dupStudent = await (Student as any).findOne({ studentId } as any);
        if (dupUser || dupStudent) {
          results.duplicatesSkipped++;
          continue;
        }
      }

      let user = await (User as any).findOne({ email } as any);
      if (!user) {
        user = await User.create({
          name,
          email,
          password: defaultPassword,
          role: 'student'
        });
      } else if (action === 'overwrite') {
        user.name = name;
        await user.save();
      }

      const existingStudent = await (Student as any).findOne({ studentId } as any);
      if (existingStudent) {
        if (action === 'overwrite') {
          existingStudent.userId = user._id;
          existingStudent.department = department;
          existingStudent.semester = semester;
          await existingStudent.save();
        }
      } else {
        await Student.create({
          userId: user._id,
          studentId,
          department,
          semester
        });
      }
      results.success++;
    } catch (err: any) {
      results.failed++;
      results.errors.push(err.message);
    }
  }

  history.successfulRecords = results.success;
  history.failedRecords = results.failed;
  history.duplicatesSkipped = results.duplicatesSkipped;
  history.uploadErrors = results.errors;
  history.status = 'completed';
  await history.save();

  res.json({
    message: 'Sync successful',
    results
  });
};

export const getUploadHistory = async (req: AuthRequest, res: Response) => {
  try {
    const history = await UploadHistory.find()
      .populate('uploadedBy', 'name email')
      .sort({ uploadedAt: -1 })
      .limit(20);
    res.json(history);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadStudentData = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const extension = path.extname(req.file.originalname).toLowerCase();
    
    let data: any[] = [];
    if (extension === '.csv') {
      data = await parseCSV(filePath);
    } else if (extension === '.xlsx' || extension === '.xls') {
      data = parseExcel(filePath);
    } else {
      fs.unlinkSync(filePath);
      return res.status(400).json({ message: 'Invalid file type. Only CSV and Excel are allowed.' });
    }

    const results = {
      total: data.length,
      success: 0,
      failed: 0,
      errors: [] as string[]
    };

    const defaultPassword = await bcrypt.hash('student123', 10);

    for (const item of data) {
      try {
        const { name, email, studentId, department, semester } = item;

        if (!name || !email || !studentId || !department || !semester) {
          results.failed++;
          results.errors.push(`Missing fields for ${name || 'unknown'}`);
          continue;
        }

        // Check if user exists
        let user = await (User as any).findOne({ email } as any);
        if (!user) {
          user = await User.create({
            name,
            email,
            password: defaultPassword,
            role: 'student'
          });
        }

        // Check if student profile exists
        const existingStudent = await (Student as any).findOne({ studentId } as any);
        if (existingStudent) {
          existingStudent.userId = user._id;
          existingStudent.department = department;
          existingStudent.semester = semester;
          await existingStudent.save();
        } else {
          await Student.create({
            userId: user._id,
            studentId,
            department,
            semester
          });
        }
        results.success++;
      } catch (err: any) {
        results.failed++;
        results.errors.push(err.message);
      }
    }

    // Clean up file
    fs.unlinkSync(filePath);

    res.json({
      message: 'Processing completed',
      results
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
