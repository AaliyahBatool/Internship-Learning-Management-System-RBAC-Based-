import { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import type { AuthRequest } from '../types/auth-request';
import { JwtUserPayload } from '../types/auth';

export const authenticate: RequestHandler = (req, res, next) => {
  const authReq = req as AuthRequest;

  const authHeader = authReq.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as JwtUserPayload;

    authReq.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
