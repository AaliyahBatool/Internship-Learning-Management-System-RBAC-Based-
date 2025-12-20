import { registerStudent, login } from './auth.controller';
import { Router } from 'express';

const router = Router();

router.post('/register', registerStudent);
router.post('/login', login);

export default router;