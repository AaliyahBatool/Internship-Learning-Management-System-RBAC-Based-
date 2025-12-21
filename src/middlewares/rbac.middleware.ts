import { RequestHandler } from 'express';
import type { AuthRequest } from '../types/auth-request';

export const authorize =
  (...allowedRoles: string[]): RequestHandler =>
  (req, res, next) => {
    const authReq = req as AuthRequest;

    if (!authReq.user || !allowedRoles.includes(authReq.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    next();
  };
