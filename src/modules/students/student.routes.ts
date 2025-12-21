import { Router } from 'express';
import { getAssignedCourses } from './student.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { getCourseChaptersWithProgress } from './student.controller';
import { getStudentCertificates } from './student.controller';


const router = Router();

router.get('/courses', authenticate, getAssignedCourses);
router.get(
  '/courses/:courseId/chapters',
  authenticate,
  getCourseChaptersWithProgress
);

router.get(
  '/certificates',
  authenticate,
  getStudentCertificates
);


export default router;