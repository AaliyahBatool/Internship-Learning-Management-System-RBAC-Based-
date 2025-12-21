import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Admin - Approve Mentor', () => {
  let adminToken: string;
  let mentorId: string;

  beforeEach(async () => {
    await User.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const admin = await User.create({
      name: 'Admin',
      email: 'admin@test.com',
      password: hashed,
      role: 'admin'
    });

    const mentor = await User.create({
      name: 'Mentor',
      email: 'mentor_pending@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: false
    });

    mentorId = mentor._id.toString();

    adminToken = jwt.sign(
      { id: admin._id.toString(), role: admin.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should allow admin to approve mentor', async () => {
    const res = await request(app)
      .patch(`/api/admin/mentors/${mentorId}/approve`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);

    const updatedMentor = await User.findById(mentorId);
    expect(updatedMentor?.isApproved).toBe(true);
  });

  it('should forbid non-admin from approving mentor', async () => {
    const mentorToken = jwt.sign(
      { id: mentorId, role: 'mentor' },
      process.env.JWT_SECRET as string
    );

    const res = await request(app)
      .patch(`/api/admin/mentors/${mentorId}/approve`)
      .set('Authorization', `Bearer ${mentorToken}`);

    expect(res.status).toBe(403);
  });
});