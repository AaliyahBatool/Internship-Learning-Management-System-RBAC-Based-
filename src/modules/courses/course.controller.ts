import { Request, Response } from 'express';
import { Course } from './course.model';
import { AuthRequest } from '../../middlewares/auth.middleware';

export const createCourse = async (req: AuthRequest, res: Response) => {
    const { title, description } = req.body;

    const course = await Course.create({
        title,
        description,
        mentor: req.user.id
    });

    res.status(201).json(course);
};