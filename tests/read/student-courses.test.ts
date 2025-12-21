import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { CourseAssignment } from '../../src/modules/assignments/course-assignment.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Student - Get Assigned Courses', () => {
  let studentToken: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await CourseAssignment.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'read_mentor@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'read_student@test.com',
      password: hashed,
      role: 'student'
    });

    const course = await Course.create({
      title: 'Read API Course',
      description: 'Read test',
      mentor: mentor._id,
      version: 1
    });

    await CourseAssignment.create({
      student: student._id,
      course: course._id,
      assignedBy: mentor._id
    });

    studentToken = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should return courses assigned to student', async () => {
    const res = await request(app)
      .get('/api/students/courses')
      .set('Authorization', `Bearer ${studentToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0]).toHaveProperty('title');
    expect(res.body[0]).toHaveProperty('mentor');
  });
});
