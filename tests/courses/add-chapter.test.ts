import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { Chapter } from '../../src/modules/courses/chapter.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Add Chapter', () => {
  let mentorToken: string;
  let studentToken: string;
  let courseId: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Chapter.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'chapter_mentor@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'chapter_student@test.com',
      password: hashed,
      role: 'student'
    });

    const course = await Course.create({
      title: 'Node Course',
      description: 'Test',
      mentor: mentor._id
    });

    courseId = course._id.toString();

    mentorToken = jwt.sign(
      { id: mentor._id.toString(), role: mentor.role },
      process.env.JWT_SECRET as string
    );

    studentToken = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should allow mentor to add chapter', async () => {
    const res = await request(app)
      .post(`/api/courses/${courseId}/chapters`)
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({
        title: 'Intro',
        content: 'Welcome',
        sequenceNumber: 1
      });

    expect(res.status).toBe(201);
  });

  it('should reject duplicate sequence number', async () => {
    await request(app)
      .post(`/api/courses/${courseId}/chapters`)
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({
        title: 'Intro',
        content: 'Welcome',
        sequenceNumber: 1
      });

    const res = await request(app)
      .post(`/api/courses/${courseId}/chapters`)
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({
        title: 'Duplicate',
        content: 'Oops',
        sequenceNumber: 1
      });

    expect(res.status).toBe(400);
  });

  it('should forbid student from adding chapter', async () => {
    const res = await request(app)
      .post(`/api/courses/${courseId}/chapters`)
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        title: 'Hack',
        content: 'Hack',
        sequenceNumber: 2
      });

    expect(res.status).toBe(403);
  });
});
