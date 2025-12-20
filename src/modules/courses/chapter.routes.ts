import { Router } from 'express';
import { addChapter } from './chapter.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/rbac.middleware';

const router = Router({ mergeParams: true });

router.post(
  '/:courseId/chapters',
  authenticate,
  authorize('mentor'),
  addChapter
);

export default router;
