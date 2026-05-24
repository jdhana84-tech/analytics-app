import { Request, Response } from 'express';
import Mark from '../models/Mark';

export const addMark = async (req: any, res: Response) => {
  try {
    const { studentId, subject, marks, maxScore } = req.body;
    const mark = await Mark.create({
      studentId,
      subject,
      marks,
      maxScore,
      teacherId: req.user._id
    });
    res.status(201).json(mark);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudentMarks = async (req: Request, res: Response) => {
  try {
    const marks = await (Mark as any).find({ studentId: req.params.studentId } as any);
    res.json(marks);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
