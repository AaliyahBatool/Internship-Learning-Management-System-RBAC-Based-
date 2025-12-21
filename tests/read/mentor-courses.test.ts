import request from 'supertest';
import app from '../../src/app';
import { User } from '../../src/modules/users/user.model';
import { Course } from '../../src/modules/courses/course.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

describe('Mentor - Get Own Courses', () => {
  let mentorToken: string;

  beforeEach(async () => {
    await User.deleteMany({});
    await Course.deleteMany({});

    const hashed = await bcrypt.hash('password123', 10);

    const mentor = await User.create({
      name: 'Mentor',
      email: 'mentor_read@test.com',
      password: hashed,
      role: 'mentor',
      isApproved: true
    });

    await Course.create([
      {
        title: 'Course 1',
        description: 'Desc 1',
        mentor: mentor._id,
        version: 1
      },
      {
        title: 'Course 2',
        description: 'Desc 2',
        mentor: mentor._id,
        version: 2
      }
    ]);

    mentorToken = jwt.sign(
      { id: mentor._id.toString(), role: mentor.role },
      process.env.JWT_SECRET as string
    );
  });

  it('should return courses created by mentor', async () => {
    const res = await request(app)
      .get('/api/mentors/courses')
      .set('Authorization', `Bearer ${mentorToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);
    expect(res.body[0]).toHaveProperty('title');
  });
});
