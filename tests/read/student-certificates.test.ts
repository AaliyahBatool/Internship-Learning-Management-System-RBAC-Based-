import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { Certificate } from '../../src/modules/certificates/certificate.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Student - Get Certificates', () => {
  let studentToken: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Certificate.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'certread_mentor@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'certread_student@test.com',
      password: hashed,
      role: 'student'
    });

    const course = await Course.create({
      title: 'Certificate Course',
      description: 'Read certs',
      mentor: mentor._id,
      version: 1
    });

    await Certificate.create({
      student: student._id,
      course: course._id,
      issuedBy: mentor._id,
      courseVersion: 1
    });

    studentToken = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should return certificates for student', async () => {
    const res = await request(app)
      .get('/api/students/certificates')
      .set('Authorization', `Bearer ${studentToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0]).toHaveProperty('verificationCode');
    expect(res.body[0]).toHaveProperty('course');
  });
});
