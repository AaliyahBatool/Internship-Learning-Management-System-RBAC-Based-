import { Router } from 'express';
import { completeChapter } from './chapter-progress.controller';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/complete', authenticate, completeChapter);

export default router;
