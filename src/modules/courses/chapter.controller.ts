import { Request, Response } from 'express';
import { Course } from './course.model';
import { Chapter } from './chapter.model';

export const addChapter = async (req: any, res: Response) => {
  const { courseId } = req.params;
  const { title, content, sequenceNumber } = req.body;

  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  if (course.mentor.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Not your course' });
  }

  try {
    const chapter = await Chapter.create({
      course: courseId,
      title,
      content,
      sequenceNumber
    });

    res.status(201).json(chapter);
  } catch (err: any) {
    if (err.code === 11000) {
      return res.status(400).json({
        message: 'Sequence number already exists'
      });
    }
    res.status(500).json({ message: 'Server error' });
  }
};
