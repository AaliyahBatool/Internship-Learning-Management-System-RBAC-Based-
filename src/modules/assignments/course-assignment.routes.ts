import { Router } from 'express';
import { assignCourse } from './course-assignment.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/rbac.middleware';

const router = Router();

router.post(
  '/',
  authenticate,
  authorize('mentor'),
  assignCourse
);

export default router;
