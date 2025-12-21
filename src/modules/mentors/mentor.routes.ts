import { Router } from 'express';
import { getMentorCourses } from './mentor.controller';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

router.get('/courses', authenticate, getMentorCourses);

export default router;
