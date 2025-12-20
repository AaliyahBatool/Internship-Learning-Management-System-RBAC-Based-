import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { CourseAssignment } from '../../src/modules/assignments/course-assignment.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Course Assignment', () => {
  let mentorToken: string;
  let studentToken: string;
  let courseId: string;
  let studentId: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await CourseAssignment.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'assign_mentor@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'assign_student@test.com',
      password: hashed,
      role: 'student'
    });

    const course = await Course.create({
      title: 'Backend LMS',
      description: 'Assignment test',
      mentor: mentor._id
    });

    courseId = course._id.toString();
    studentId = student._id.toString();

    mentorToken = jwt.sign(
      { id: mentor._id.toString(), role: mentor.role },
      process.env.JWT_SECRET as string
    );

    studentToken = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should allow mentor to assign course to student', async () => {
    const res = await request(app)
      .post('/api/assignments')
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({
        studentId,
        courseId
      });

    expect(res.status).toBe(201);
  });

  it('should forbid student from assigning course', async () => {
    const res = await request(app)
      .post('/api/assignments')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        studentId,
        courseId
      });

    expect(res.status).toBe(403);
  });

  it('should not allow duplicate assignment', async () => {
    await request(app)
      .post('/api/assignments')
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({
        studentId,
        courseId
      });

    const res = await request(app)
      .post('/api/assignments')
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({
        studentId,
        courseId
      });

    expect(res.status).toBe(400);
  });
});
