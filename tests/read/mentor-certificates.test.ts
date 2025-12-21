import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { Certificate } from '../../src/modules/certificates/certificate.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Mentor - Get Issued Certificates', () => {
  let mentorToken: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Certificate.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'mentor_cert@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'cert_student@test.com',
      password: hashed,
      role: 'student'
    });

    const course = await Course.create({
      title: 'Issued Cert Course',
      description: 'Test',
      mentor: mentor._id,
      version: 1
    });

    await Certificate.create({
      student: student._id,
      course: course._id,
      issuedBy: mentor._id,
      courseVersion: 1
    });

    mentorToken = jwt.sign(
      { id: mentor._id.toString(), role: mentor.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should return certificates issued by mentor', async () => {
    const res = await request(app)
      .get('/api/mentors/certificates')
      .set('Authorization', `Bearer ${mentorToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0]).toHaveProperty('verificationCode');
    expect(res.body[0]).toHaveProperty('student');
  });
});
