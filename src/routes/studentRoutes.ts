import express from 'express';
import { getAllStudents, createStudent } from '../controllers/studentController';
import { protect, teacherOrAdmin } from '../middleware/authMiddleware';

const router = express.Router();

router.use(protect);
router.use(teacherOrAdmin);

router.get('/', getAllStudents);
router.post('/', createStudent);

export default router;
