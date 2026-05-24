/**
 * EduInsight Dummy Data Seeder
 * Use this to populate your MongoDB Atlas instance with initial data.
 */
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './src/models/User.ts';
import Student from './src/models/Student.ts';

dotenv.config();

const seedData = async () => {
  const MONGO_URI = process.env.MONGO_URI;

  if (!MONGO_URI) {
    console.error("MONGO_URI is required to run the seeder.");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});

    // Create Admin
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@eduinsight.com',
      password: adminPassword,
      role: 'admin',
      profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
    });

    // Create Teacher
    const teacherPassword = await bcrypt.hash('teacher123', 10);
    const teacher = await User.create({
      name: 'Dr. Michael Chen',
      email: 'chen@eduinsight.com',
      password: teacherPassword,
      role: 'teacher',
      profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher'
    });

    // Create Student User
    const studentPassword = await bcrypt.hash('student123', 10);
    const studentUser = await User.create({
      name: 'Alex Rivera',
      email: 'alex@student.com',
      password: studentPassword,
      role: 'student',
      profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student'
    });

    // Create Student Profile
    await Student.create({
      userId: studentUser._id,
      department: 'Computer Science',
      semester: 4,
      studentId: 'CS-2026-001',
      attendancePercentage: 94
    });

    console.log("Seeding completed successfully!");
    console.log("Default credentials:");
    console.log("- Admin: admin@eduinsight.com / admin123");
    console.log("- Teacher: chen@eduinsight.com / teacher123");
    console.log("- Student: alex@student.com / student123");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedData();
