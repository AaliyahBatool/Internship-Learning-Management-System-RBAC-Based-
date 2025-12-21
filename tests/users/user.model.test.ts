import mongoose from 'mongoose';
import { User } from '../../src/modules/users/user.model';

describe('User Model', () => {

  beforeEach(async () => {
  await mongoose.connection.db!.dropDatabase();
});


  it('should default isApproved to false for mentor', async () => {
    const mentor = await User.create({
      name: 'Mentor',
      email: 'mentor@test.com',
      password: 'password',
      role: 'mentor'
    });

    expect(mentor.isApproved).toBe(false);
  });

  it('should default isApproved to true for student', async () => {
    const student = await User.create({
      name: 'Student',
      email: 'student@test.com',
      password: 'password',
      role: 'student'
    });

    expect(student.isApproved).toBe(true);
  });
});
