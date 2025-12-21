import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { Certificate } from '../../src/modules/certificates/certificate.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Certificate PDF', () => {
  let studentToken: string;
  let certificateId: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Certificate.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'pdf_mentor@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'pdf_student@test.com',
      password: hashed,
      role: 'student'
    });

    const course = await Course.create({
      title: 'PDF Course',
      description: 'PDF test',
      mentor: mentor._id,
      version: 1
    });

    const cert = await Certificate.create({
      student: student._id,
      course: course._id,
      issuedBy: mentor._id,
      courseVersion: 1
    });

    certificateId = cert._id.toString();

    studentToken = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should allow student to download certificate PDF', async () => {
    const res = await request(app)
      .get(`/api/certificates/${certificateId}/pdf`)
      .set('Authorization', `Bearer ${studentToken}`);

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toContain('application/pdf');
  });
});