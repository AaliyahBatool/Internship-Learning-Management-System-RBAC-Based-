import request from "supertest";
import app from "../../src/app";
import mongoose from "mongoose";
import { User } from "../../src/modules/users/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Course } from '../../src/modules/courses/course.model';


describe('Create Course', () => {
  let mentorToken: string;
  let studentToken: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'mentor_course@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    const student = await User.create({
      name: 'Student',
      email: 'student_course@test.com',
      password: hashed,
      role: 'student'
    });

    mentorToken = jwt.sign(
      { id: mentor._id.toString(), role: mentor.role },
      process.env.JWT_SECRET!
    );

    studentToken = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET!
    );
  });

  it('should allow mentor to create course', async () => {
    const res = await request(app)
      .post('/api/courses')
      .set('Authorization', `Bearer ${mentorToken}`)
      .send({
        title: 'Node.js Basics',
        description: 'Learn Node'
      });

    expect(res.status).toBe(201);
  });

  it('should forbid student from creating course', async () => {
    const res = await request(app)
      .post('/api/courses')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        title: 'Hack',
        description: 'Hack'
      });

    expect(res.status).toBe(403);
  });
});
