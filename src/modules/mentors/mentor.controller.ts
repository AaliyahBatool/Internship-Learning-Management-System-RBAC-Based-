import { Response } from 'express';
import { Course } from '../courses/course.model';

export const getMentorCourses = async (req: any, res: Response) => {
  if (req.user.role !== 'mentor') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const courses = await Course.find({
    mentor: req.user.id
  }).sort({ createdAt: -1 });

  const result = courses.map(c => ({
    courseId: c._id,
    title: c.title,
    description: c.description,
    version: c.version
  }));

  return res.status(200).json(result);
};
