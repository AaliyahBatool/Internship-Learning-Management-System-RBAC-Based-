import { Request } from 'express';
import { JwtUserPayload } from './auth';

export interface AuthRequest extends Request {
  user?: JwtUserPayload;
}