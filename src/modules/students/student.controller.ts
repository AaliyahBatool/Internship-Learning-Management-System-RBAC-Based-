import { RequestHandler } from 'express';
import type { AuthRequest } from '../../types/auth-request';
import type { PopulatedCourse, PopulatedUser } from '../../types/populated';

import { CourseAssignment } from '../assignments/course-assignment.model';
import { Chapter } from '../courses/chapter.model';
import { ChapterProgress } from '../progress/chapter-progress.model';
import { Certificate } from '../certificates/certificate.model';

/* ============================
   GET ASSIGNED COURSES (STUDENT)
============================ */
export const getAssignedCourses: RequestHandler = async (req, res) => {
  const authReq = req as AuthRequest;

  if (!authReq.user || authReq.user.role !== 'student') {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  const assignments = await CourseAssignment.find({
    student: authReq.user.id
  }).populate({
    path: 'course',
    populate: {
      path: 'mentor',
      select: 'name'
    }
  });

  const result = assignments.map(a => {
    const course = a.course as unknown as PopulatedCourse & {
      description: string;
      mentor: PopulatedUser;
      courseVersion: number;
    };

    return {
      courseId: course._id,
      title: course.title,
      description: course.description,
      mentor: course.mentor.name,
      version: course.courseVersion
    };
  });

  res.status(200).json(result);
};

/* ============================
   GET COURSE CHAPTERS + PROGRESS
============================ */
export const getCourseChaptersWithProgress: RequestHandler = async (req, res) => {
  const authReq = req as AuthRequest;

  if (!authReq.user || authReq.user.role !== 'student') {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  const { courseId } = req.params;
  const studentId = authReq.user.id;

  const assignment = await CourseAssignment.findOne({
    student: studentId,
    course: courseId
  });

  if (!assignment) {
    res.status(403).json({ message: 'Course not assigned' });
    return;
  }

  const chapters = await Chapter.find({ course: courseId }).sort({
    sequenceNumber: 1
  });

  const progress = await ChapterProgress.find({
    student: studentId,
    course: courseId,
    completed: true
  });

  const completedSet = new Set(
    progress.map(p => p.chapter.toString())
  );

  const result = chapters.map(ch => ({
    chapterId: ch._id,
    title: ch.title,
    sequenceNumber: ch.sequenceNumber,
    completed: completedSet.has(ch._id.toString())
  }));

  res.status(200).json(result);
};

/* ============================
   GET STUDENT CERTIFICATES
============================ */
export const getStudentCertificates: RequestHandler = async (req, res) => {
  const authReq = req as AuthRequest;

  if (!authReq.user || authReq.user.role !== 'student') {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  const certificates = await Certificate.find({
    student: authReq.user.id
  })
    .populate({
      path: 'course',
      select: 'title'
    })
    .sort({ issuedAt: -1 });

  const result = certificates.map(c => {
    const course = c.course as unknown as PopulatedCourse;

    return {
      certificateId: c._id,
      course: course.title,
      version: c.courseVersion,
      issuedAt: c.issuedAt,
      verificationCode: c.verificationCode
    };
  });

  res.status(200).json(result);
};
