import { Request, Response } from 'express';
import { CourseAssignment } from './course-assignment.model';
import { Course } from '../courses/course.model';
import { User } from '../users/user.model';

export const assignCourse = async (req: any, res: Response) => {
  const { studentId, courseId } = req.body;


  if (!studentId || !courseId) {
    return res.status(400).json({ message: 'studentId and courseId required' });
  }


  const student = await User.findById(studentId);
  if (!student || student.role !== 'student') {
    return res.status(400).json({ message: 'Invalid student' });
  }


  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }


  if (course.mentor.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Not your course' });
  }

  try {
    const assignment = await CourseAssignment.create({
      student: studentId,
      course: courseId,
      assignedBy: req.user.id
    });

    return res.status(201).json(assignment);
  } catch (err: any) {
    // Duplicate assignment
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Course already assigned' });
    }
    return res.status(500).json({ message: 'Server error' });
  }
};
