import { CourseAssignment } from '../assignments/course-assignment.model';
import { Chapter } from '../courses/chapter.model';
import { ChapterProgress } from '../progress/chapter-progress.model';
import { Response } from 'express';
import { Certificate } from '../certificates/certificate.model';
import { Response } from 'express';

export const getAssignedCourses = async (req: any, res: Response) => {
  // Only students should access this
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const assignments = await CourseAssignment.find({
    student: req.user.id
  })
    .populate({
      path: 'course',
      populate: {
        path: 'mentor',
        select: 'name'
      }
    });

  const result = assignments.map((a: any) => ({
    courseId: a.course._id,
    title: a.course.title,
    description: a.course.description,
    mentor: a.course.mentor.name,
    version: a.course.version
  }));

  return res.status(200).json(result);
};

export const getCourseChaptersWithProgress = async (req: any, res: Response) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { courseId } = req.params;
  const studentId = req.user.id;

  // 1. Ensure course is assigned to student
  const assignment = await CourseAssignment.findOne({
    student: studentId,
    course: courseId
  });

  if (!assignment) {
    return res.status(403).json({ message: 'Course not assigned' });
  }

  // 2. Fetch chapters (ordered)
  const chapters = await Chapter.find({ course: courseId })
    .sort({ sequenceNumber: 1 });

  // 3. Fetch progress for student
  const progress = await ChapterProgress.find({
    student: studentId,
    course: courseId,
    completed: true
  });

  const completedSet = new Set(
    progress.map(p => p.chapter.toString())
  );

  // 4. Merge chapters + progress
  const result = chapters.map(ch => ({
    chapterId: ch._id,
    title: ch.title,
    sequenceNumber: ch.sequenceNumber,
    completed: completedSet.has(ch._id.toString())
  }));

  return res.status(200).json(result);
};

export const getStudentCertificates = async (req: any, res: Response) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const certificates = await Certificate.find({
    student: req.user.id
  })
    .populate({
      path: 'course',
      select: 'title'
    })
    .sort({ issuedAt: -1 });

  const result = certificates.map(c => ({
    certificateId: c._id,
    course: c.course.title,
    version: c.courseVersion,
    issuedAt: c.issuedAt,
    verificationCode: c.verificationCode
  }));

  return res.status(200).json(result);
};