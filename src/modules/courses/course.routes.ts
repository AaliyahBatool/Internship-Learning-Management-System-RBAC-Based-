import { Router } from 'express';
import { createCourse } from './course.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/rbac.middleware';

const router = Router();

router.post('/', authenticate, authorize('mentor'), createCourse);

export default router;