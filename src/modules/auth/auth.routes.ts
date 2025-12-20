import { registerStudent } from './auth.controller';
import { Router } from 'express';

const router = Router();

router.post('/register', registerStudent);

export default router;