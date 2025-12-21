import { Response } from 'express';
import { CourseAssignment } from '../assignments/course-assignment.model';
import { Chapter } from '../courses/chapter.model';
import { ChapterProgress } from './chapter-progress.model';

export const completeChapter = async (req: any, res: Response) => {
  const { courseId, chapterId } = req.body;
  const studentId = req.user.id;


  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Only students can complete chapters' });
  }


  const assignment = await CourseAssignment.findOne({
    student: studentId,
    course: courseId
  });

  if (!assignment) {
    return res.status(403).json({ message: 'Course not assigned' });
  }


  const chapter = await Chapter.findOne({
    _id: chapterId,
    course: courseId
  });

  if (!chapter) {
    return res.status(404).json({ message: 'Chapter not found' });
  }


  const existingProgress = await ChapterProgress.findOne({
    student: studentId,
    course: courseId,
    chapter: chapterId
  });

  if (existingProgress?.completed) {
    return res.status(400).json({ message: 'Chapter already completed' });
  }


  if (chapter.sequenceNumber > 1) {
    const prevChapter = await Chapter.findOne({
      course: courseId,
      sequenceNumber: chapter.sequenceNumber - 1
    });

    const prevProgress = await ChapterProgress.findOne({
      student: studentId,
      course: courseId,
      chapter: prevChapter?._id,
      completed: true
    });

    if (!prevProgress) {
      return res.status(400).json({ message: 'Previous chapter not completed' });
    }
  }


  await ChapterProgress.findOneAndUpdate(
    {
      student: studentId,
      course: courseId,
      chapter: chapterId
    },
    {
      completed: true,
      completedAt: new Date()
    },
    { upsert: true, new: true }
  );

  return res.status(200).json({ message: 'Chapter completed' });
};
