import request from 'supertest';
import app from '../../src/app';
import mongoose from 'mongoose';


describe('Student Registration', () => {

    beforeEach(async () => {
  await mongoose.connection.db!.dropDatabase();
});


    it('should register a student succefully', async () => {
        const res = await request(app)
        .post('/api/auth/register')
        .send({
            name: 'Test Student',
            email: 'student@test.com',
            password: 'password123'
        });

        expect(res.status).toBe(201);
        expect(res.body.user.role).toBe('student');
    })
})