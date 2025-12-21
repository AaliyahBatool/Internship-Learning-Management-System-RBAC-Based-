import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { CourseAssignment } from '../../src/modules/assignments/course-assignment.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Mentor - Get Enrolled Students', () => {
  let mentorToken: string;
  let courseId: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await CourseAssignment.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'mentor_students@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student1 = await User.create({
      name: 'Student One',
      email: 's1@test.com',
      password: hashed,
      role: 'student'
    });

    const student2 = await User.create({
      name: 'Student Two',
      email: 's2@test.com',
      password: hashed,
      role: 'student'
    });

    const course = await Course.create({
      title: 'Mentor Students Course',
      description: 'Test',
      mentor: mentor._id,
      version: 1
    });

    courseId = course._id.toString();

    await CourseAssignment.create([
      {
        student: student1._id,
        course: course._id,
        assignedBy: mentor._id
      },
      {
        student: student2._id,
        course: course._id,
        assignedBy: mentor._id
      }
    ]);

    mentorToken = jwt.sign(
      { id: mentor._id.toString(), role: mentor.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should return students enrolled in course', async () => {
    const res = await request(app)
      .get(`/api/mentors/courses/${courseId}/students`)
      .set('Authorization', `Bearer ${mentorToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);
    expect(res.body[0]).toHaveProperty('email');
  });
});
