import { Response } from 'express';
import { Course } from '../courses/course.model';
import { CourseAssignment } from '../assignments/course-assignment.model';
import { Certificate } from '../certificates/certificate.model';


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

export const getCourseStudents = async (req: any, res: Response) => {
  if (req.user.role !== 'mentor') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { courseId } = req.params;


  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  if (course.mentor.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Not your course' });
  }


  const assignments = await CourseAssignment.find({ course: courseId })
    .populate({
      path: 'student',
      select: 'name email'
    });

  const result = assignments.map((a: any) => ({
    studentId: a.student._id,
    name: a.student.name,
    email: a.student.email
  }));

  return res.status(200).json(result);
};

export const getIssuedCertificates = async (req: any, res: Response) => {
  if (req.user.role !== 'mentor') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const certificates = await Certificate.find({
    issuedBy: req.user.id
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

  const result = certificates.map(c => ({
    certificateId: c._id,
    student: {
      name: c.student.name,
      email: c.student.email
    },
    course: c.course.title,
    version: c.courseVersion,
    issuedAt: c.issuedAt,
    verificationCode: c.verificationCode
  }));

  return res.status(200).json(result);
};
