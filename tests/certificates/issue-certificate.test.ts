import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { Chapter } from '../../src/modules/courses/chapter.model';
import { CourseAssignment } from '../../src/modules/assignments/course-assignment.model';
import { ChapterProgress } from '../../src/modules/progress/chapter-progress.model';
import { Certificate } from '../../src/modules/certificates/certificate.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Issue Certificate', () => {
  let mentorToken: string;
  let studentToken: string;
  let courseId: string;
  let studentId: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Chapter.deleteMany({});
    await CourseAssignment.deleteMany({});
    await ChapterProgress.deleteMany({});
    await Certificate.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'cert_mentor@test.com',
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

    studentId = student._id.toString();

    const course = await Course.create({
      title: 'Certificate Course',
      description: 'Cert test',
      mentor: mentor._id,
      version: 1
    });

    courseId = course._id.toString();

    const ch1 = await Chapter.create({
      course: courseId,
      title: 'C1',
      content: 'Intro',
      sequenceNumber: 1
    });

    const ch2 = await Chapter.create({
      course: courseId,
      title: 'C2',
      content: 'Advanced',
      sequenceNumber: 2
    });

    await CourseAssignment.create({
      student: student._id,
      course: course._id,
      assignedBy: mentor._id
    });

    // Complete both chapters
    await ChapterProgress.create([
      {
        student: student._id,
        course: course._id,
        chapter: ch1._id,
        completed: true,
        completedAt: new Date()
      },
      {
        student: student._id,
        course: course._id,
        chapter: ch2._id,
        completed: true,
        completedAt: new Date()
      }
    ]);

    mentorToken = jwt.sign(
      { id: mentor._id.toString(), role: mentor.role },
      process.env.JWT_SECRET as string
    );

    studentToken = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should allow mentor to issue certificate after completion', async () => {
    const res = await request(app)
      .post('/api/certificates/issue')
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({
        studentId,
        courseId
      });

    expect(res.status).toBe(201);
  });

  it('should NOT allow issuing certificate twice for same version', async () => {
    await request(app)
      .post('/api/certificates/issue')
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({ studentId, courseId });

    const res = await request(app)
      .post('/api/certificates/issue')
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({ studentId, courseId });

    expect(res.status).toBe(400);
  });

  it('should forbid student from issuing certificate', async () => {
    const res = await request(app)
      .post('/api/certificates/issue')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ studentId, courseId });

    expect(res.status).toBe(403);
  });

  it('should NOT issue certificate if course not completed', async () => {
    await ChapterProgress.deleteMany({});

    const res = await request(app)
      .post('/api/certificates/issue')
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({ studentId, courseId });

    expect(res.status).toBe(400);
  });
});
