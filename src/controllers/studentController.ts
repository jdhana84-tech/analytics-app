import { Request, Response } from 'express';
import User from '../models/User';
import Student from '../models/Student';

export const getAllStudents = async (req: Request, res: Response) => {
  try {
    const students = await (Student as any).find().populate('userId', 'name email');
    res.json(students);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createStudent = async (req: Request, res: Response) => {
  try {
    const { name, email, department, semester, studentId } = req.body;
    
    // Create user first (default student role)
    const user = await User.create({
      name,
      email,
      password: 'password123', // Default password
      role: 'student'
    });

    const student = await Student.create({
      userId: user._id,
      department,
      semester,
      studentId
    });

    res.status(201).json(student);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
