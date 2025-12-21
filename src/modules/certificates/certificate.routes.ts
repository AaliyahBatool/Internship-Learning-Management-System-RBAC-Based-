import { Router } from 'express';
import { issueCertificate } from './certificate.controller';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/issue', authenticate, issueCertificate);

export default router;
