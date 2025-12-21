import { RequestHandler } from 'express';
import { Course } from './course.model';
import type { AuthRequest } from '../../types/auth-request';

export const createCourse: RequestHandler = async (req, res) => {
  const authReq = req as AuthRequest;

  if (!authReq.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const course = await Course.create({
    title: req.body.title,
    description: req.body.description,
    mentor: authReq.user.id
  });

  res.status(201).json(course);
};