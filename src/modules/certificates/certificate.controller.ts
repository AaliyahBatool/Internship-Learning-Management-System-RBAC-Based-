import { Response } from 'express';
import { Course } from '../courses/course.model';
import { Chapter } from '../courses/chapter.model';
import { ChapterProgress } from '../progress/chapter-progress.model';
import { Certificate } from './certificate.model';

export const issueCertificate = async (req: any, res: Response) => {
  const { studentId, courseId } = req.body;
  const mentorId = req.user.id;


  if (req.user.role !== 'mentor') {
    return res.status(403).json({ message: 'Only mentors can issue certificates' });
  }

  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  if (course.mentor.toString() !== mentorId) {
    return res.status(403).json({ message: 'Not your course' });
  }


  const totalChapters = await Chapter.countDocuments({ course: courseId });

  const completedChapters = await ChapterProgress.countDocuments({
    student: studentId,
    course: courseId,
    completed: true
  });

  if (totalChapters === 0 || completedChapters !== totalChapters) {
    return res.status(400).json({ message: 'Course not completed' });
  }

  try {
    const certificate = await Certificate.create({
      student: studentId,
      course: courseId,
      issuedBy: mentorId,
      courseVersion: course.version
    });

    return res.status(201).json(certificate);
  } catch (err: any) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Certificate already issued for this version' });
    }
    return res.status(500).json({ message: 'Server error' });
  }
};

export const verifyCertificate = async (req: Request, res: Response) => {
  const { verificationCode } = req.params;

  const certificate = await Certificate.findOne({ verificationCode })
    .populate({ path: 'student', select: 'name' })
    .populate({ path: 'course', select: 'title' })
    .populate({ path: 'issuedBy', select: 'name' });

  if (!certificate) {
    return res.status(404).json({ message: 'Certificate not found' });
  }

  return res.status(200).json({
    student: certificate.student.name,
    course: certificate.course.title,
    version: certificate.courseVersion,
    issuedAt: certificate.issuedAt,
    issuedBy: certificate.issuedBy.name
  });
};