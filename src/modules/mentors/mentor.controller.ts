import { RequestHandler } from 'express';
import type { AuthRequest } from '../../types/auth-request';
import type { PopulatedUser, PopulatedCourse } from '../../types/populated';

import { Course } from '../courses/course.model';
import { CourseAssignment } from '../assignments/course-assignment.model';
import { Certificate } from '../certificates/certificate.model';

/* ============================
   GET MENTOR COURSES
============================ */
export const getMentorCourses: RequestHandler = async (req, res) => {
  const authReq = req as AuthRequest;

  if (!authReq.user || authReq.user.role !== 'mentor') {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  const courses = await Course.find({
    mentor: authReq.user.id
  }).sort({ createdAt: -1 });

  const result = courses.map(c => ({
    courseId: c._id,
    title: c.title,
    description: c.description,
    version: c.courseVersion
  }));

  res.status(200).json(result);
};

/* ============================
   GET COURSE STUDENTS
============================ */
export const getCourseStudents: RequestHandler = async (req, res) => {
  const authReq = req as AuthRequest;

  if (!authReq.user || authReq.user.role !== 'mentor') {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  const { courseId } = req.params;

  const course = await Course.findById(courseId);
  if (!course) {
    res.status(404).json({ message: 'Course not found' });
    return;
  }

  if (course.mentor.toString() !== authReq.user.id) {
    res.status(403).json({ message: 'Not your course' });
    return;
  }

  const assignments = await CourseAssignment.find({ course: courseId })
    .populate({
      path: 'student',
      select: 'name email'
    });

  const result = assignments.map(a => {
    const student = a.student as unknown as PopulatedUser & {
      email: string;
    };

    return {
      studentId: student._id,
      name: student.name,
      email: student.email
    };
  });

  res.status(200).json(result);
};

/* ============================
   GET ISSUED CERTIFICATES
============================ */
export const getIssuedCertificates: RequestHandler = async (req, res) => {
  const authReq = req as AuthRequest;

  if (!authReq.user || authReq.user.role !== 'mentor') {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  const certificates = await Certificate.find({
    issuedBy: authReq.user.id
  })
    .populate({
      path: 'student',
      select: 'name email'
    })
    .populate({
      path: 'course',
      select: 'title'
    })
    .sort({ issuedAt: -1 });

  const result = certificates.map(c => {
    const student = c.student as unknown as PopulatedUser & {
      email: string;
    };
    const course = c.course as unknown as PopulatedCourse;

    return {
      certificateId: c._id,
      student: {
        name: student.name,
        email: student.email
      },
      course: course.title,
      version: c.courseVersion,
      issuedAt: c.issuedAt,
      verificationCode: c.verificationCode
    };
  });

  res.status(200).json(result);
};
