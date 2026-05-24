import { Response } from 'express';
import User from '../models/User';
import Student from '../models/Student';
import Mark from '../models/Mark';
import Attendance from '../models/Attendance';

export const getDashboardStats = async (req: any, res: Response) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalTeachers = await User.countDocuments({ role: 'teacher' });
    
    // Average attendance
    const attendanceStats = await Attendance.aggregate([
      { $group: { _id: null, avg: { $avg: { $divide: ["$presentDays", "$totalDays"] } } } }
    ]);
    const attendanceRate = attendanceStats.length > 0 ? (attendanceStats[0].avg * 100).toFixed(1) : 0;

    // Pass percentage (assuming > 40 is pass)
    const marks = await (Mark as any).find({});
    const passCount = marks.filter((m: any) => (m.marks / m.maxScore) >= 0.4).length;
    const passPercentage = marks.length > 0 ? ((passCount / marks.length) * 100).toFixed(1) : 0;

    res.json({
      totalStudents,
      totalTeachers,
      attendanceRate: Number(attendanceRate),
      passPercentage: Number(passPercentage),
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getPerformanceAnalytics = async (req: any, res: Response) => {
  try {
    // Subject wise average marks
    const subjectStats = await Mark.aggregate([
      {
        $group: {
          _id: "$subject",
          averageMarks: { $avg: "$marks" },
          maxScore: { $first: "$maxScore" }
        }
      },
      {
        $project: {
          subject: "$_id",
          averagePercentage: { $multiply: [{ $divide: ["$averageMarks", "$maxScore"] }, 100] }
        }
      }
    ]);

    // Monthly performance trends (mocked by date)
    const monthlyTrends = await Mark.aggregate([
      {
        $group: {
          _id: { $month: "$date" },
          avg: { $avg: "$marks" }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    res.json({
      subjectStats,
      monthlyTrends: monthlyTrends.map(t => ({ month: t._id, average: t.avg })),
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
