import request from 'supertest';
import app from '../../src/app';
import mongoose from 'mongoose';
import { User } from '../../src/modules/users/user.model';
import bcrypt from 'bcrypt';

describe('Login', () => {
  beforeEach(async () => {
    await User.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    await User.create({
      name: 'Student',
      email: 'loginstudent@test.com',
      password: hashed,
      role: 'student'
    });

    await User.create({
      name: 'Mentor',
      email: 'mentor@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: false
    });
  });

  it('should login student successfully', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'loginstudent@test.com',
        password: 'password123'
      });

    expect(res.status).toBe(200);
  });

  it('should reject unapproved mentor', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'mentor@test.com',
        password: 'password123'
      });

    expect(res.status).toBe(403);
  });
});
