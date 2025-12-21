import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import { Chapter } from '../../src/modules/courses/chapter.model';
import { CourseAssignment } from '../../src/modules/assignments/course-assignment.model';
import { ChapterProgress } from '../../src/modules/progress/chapter-progress.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Student - Get Course Chapters with Progress', () => {
  let studentToken: string;
  let courseId: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Chapter.deleteMany({});
    await CourseAssignment.deleteMany({});
    await ChapterProgress.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'chapters_mentor@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'chapters_student@test.com',
      password: hashed,
      role: 'student'
    });

    const course = await Course.create({
      title: 'Chapters Course',
      description: 'Chapters read',
      mentor: mentor._id,
      version: 1
    });

    courseId = course._id.toString();

    const ch1 = await Chapter.create({
      course: course._id,
      title: 'Chapter 1',
      content: 'Intro',
      sequenceNumber: 1
    });

    const ch2 = await Chapter.create({
      course: course._id,
      title: 'Chapter 2',
      content: 'Advanced',
      sequenceNumber: 2
    });

    await CourseAssignment.create({
      student: student._id,
      course: course._id,
      assignedBy: mentor._id
    });

    // Student completed only chapter 1
    await ChapterProgress.create({
      student: student._id,
      course: course._id,
      chapter: ch1._id,
      completed: true,
      completedAt: new Date()
    });

    studentToken = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should return chapters with completion status', async () => {
    const res = await request(app)
      .get(`/api/students/courses/${courseId}/chapters`)
      .set('Authorization', `Bearer ${studentToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);
    expect(res.body[0].completed).toBe(true);
    expect(res.body[1].completed).toBe(false);
  });
});
