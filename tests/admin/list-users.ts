import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Admin - List Users', () => {
  let adminToken: string;

  beforeEach(async () => {
    await User.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const admin = await User.create({
      name: 'Admin',
      email: 'admin_list@test.com',
      password: hashed,
      role: 'admin'
    });

    await User.create([
      {
        name: 'Mentor',
        email: 'mentor_list@test.com',
        password: hashed,
        role: 'mentor',
        isApproved: false
      },
      {
        name: 'Student',
        email: 'student_list@test.com',
        password: hashed,
        role: 'student'
      }
    ]);

    adminToken = jwt.sign(
      { id: admin._id.toString(), role: admin.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should return all users for admin', async () => {
    const res = await request(app)
      .get('/api/admin/users')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(3);
    expect(res.body[0]).toHaveProperty('role');
  });

  it('should forbid non-admin access', async () => {
    const mentor = await User.findOne({ role: 'mentor' });

    const mentorToken = jwt.sign(
      { id: mentor!._id.toString(), role: mentor!.role },
      process.env.JWT_SECRET as string
    );

    const res = await request(app)
      .get('/api/admin/users')
      .set('Authorization', `Bearer ${mentorToken}`);

    expect(res.status).toBe(403);
  });
});