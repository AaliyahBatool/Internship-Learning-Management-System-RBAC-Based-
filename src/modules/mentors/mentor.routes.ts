import { Router } from 'express';
import { getMentorCourses } from './mentor.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { getCourseStudents } from './mentor.controller';
import { getIssuedCertificates } from './mentor.controller';

const router = Router();

router.get('/courses', authenticate, getMentorCourses);

router.get(
  '/courses/:courseId/students',
  authenticate,
  getCourseStudents
);

router.get(
  '/certificates',
  authenticate,
  getIssuedCertificates
);

export default router;
