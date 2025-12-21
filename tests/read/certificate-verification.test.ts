import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { Certificate } from '../../src/modules/certificates/certificate.model';
import bcrypt from 'bcrypt';

describe('Public - Verify Certificate', () => {
  let verificationCode: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Certificate.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'verify_mentor@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'verify_student@test.com',
      password: hashed,
      role: 'student'
    });

    const course = await Course.create({
      title: 'Verification Course',
      description: 'Verify test',
      mentor: mentor._id,
      version: 1
    });

    const cert = await Certificate.create({
      student: student._id,
      course: course._id,
      issuedBy: mentor._id,
      courseVersion: 1
    });

    verificationCode = cert.verificationCode;
  });

  it('should verify certificate by code', async () => {
    const res = await request(app)
      .get(`/api/certificates/verify/${verificationCode}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('student');
    expect(res.body).toHaveProperty('course');
    expect(res.body).toHaveProperty('issuedBy');
  });

  it('should return 404 for invalid code', async () => {
    const res = await request(app)
      .get('/api/certificates/verify/invalid-code');

    expect(res.status).toBe(404);
  });
});
