import request from 'supertest';
import app from '../../src/app';
import mongoose from 'mongoose';

// console.log('TEST MONGO_URI:', process.env.MONGO_URI);


describe('Student Registration', () => {
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGO_URI as string);
    });

    afterAll(async () => {
        await mongoose.connection.dropDatabase();
        await mongoose.connection.close();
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