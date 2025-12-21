import { Router } from 'express';
import { issueCertificate } from './certificate.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { verifyCertificate } from './certificate.controller';
import { downloadCertificatePDF } from './certificate.controller';

const router = Router();

router.post('/issue', authenticate, issueCertificate);
router.get('/verify/:verificationCode', verifyCertificate);
router.get(
  '/:certificateId/pdf',
  authenticate,
  downloadCertificatePDF
);



export default router;
