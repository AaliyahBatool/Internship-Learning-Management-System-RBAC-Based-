import { Router } from 'express';
import { approveMentor } from './admin.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { listUsers } from './admin.controller';

const router = Router();

router.patch(
  '/mentors/:mentorId/approve',
  authenticate,
  approveMentor
);

router.get('/users', authenticate, listUsers);


export default router;