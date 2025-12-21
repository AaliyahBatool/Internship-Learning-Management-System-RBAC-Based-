import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { Chapter } from '../../src/modules/courses/chapter.model';
import { CourseAssignment } from '../../src/modules/assignments/course-assignment.model';
import { ChapterProgress } from '../../src/modules/progress/chapter-progress.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Chapter Progress', () => {
  let studentToken: string;
  let mentorToken: string;
  let courseId: string;
  let chapter1Id: string;
  let chapter2Id: string;
  let studentId: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Chapter.deleteMany({});
    await CourseAssignment.deleteMany({});
    await ChapterProgress.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'progress_mentor@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'progress_student@test.com',
      password: hashed,
      role: 'student'
    });

    studentId = student._id.toString();

    const course = await Course.create({
      title: 'Sequential Course',
      description: 'Progress test',
      mentor: mentor._id
    });

    courseId = course._id.toString();

    // Chapters (1 -> 2)
    const ch1 = await Chapter.create({
      course: courseId,
      title: 'Chapter 1',
      content: 'Intro',
      sequenceNumber: 1
    });

    const ch2 = await Chapter.create({
      course: courseId,
      title: 'Chapter 2',
      content: 'Advanced',
      sequenceNumber: 2
    });

    chapter1Id = ch1._id.toString();
    chapter2Id = ch2._id.toString();

    // Assign course
    await CourseAssignment.create({
      student: student._id,
      course: course._id,
      assignedBy: mentor._id
    });

    studentToken = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET as string
    );

    mentorToken = jwt.sign(
      { id: mentor._id.toString(), role: mentor.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should allow student to complete first chapter', async () => {
    const res = await request(app)
      .post('/api/progress/complete')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        courseId,
        chapterId: chapter1Id
      });

    expect(res.status).toBe(200);
  });

  it('should NOT allow skipping chapters', async () => {
    const res = await request(app)
      .post('/api/progress/complete')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        courseId,
        chapterId: chapter2Id
      });

    expect(res.status).toBe(400);
  });

  it('should allow completing chapter 2 only after chapter 1', async () => {
    await request(app)
      .post('/api/progress/complete')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        courseId,
        chapterId: chapter1Id
      });

    const res = await request(app)
      .post('/api/progress/complete')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        courseId,
        chapterId: chapter2Id
      });

    expect(res.status).toBe(200);
  });

  it('should NOT allow completing same chapter twice', async () => {
    await request(app)
      .post('/api/progress/complete')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        courseId,
        chapterId: chapter1Id
      });

    const res = await request(app)
      .post('/api/progress/complete')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        courseId,
        chapterId: chapter1Id
      });

    expect(res.status).toBe(400);
  });

  it('should forbid mentor from completing progress', async () => {
    const res = await request(app)
      .post('/api/progress/complete')
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({
        courseId,
        chapterId: chapter1Id
      });

    expect(res.status).toBe(403);
  });
});
