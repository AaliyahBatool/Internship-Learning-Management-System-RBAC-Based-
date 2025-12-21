import express from 'express';
import cors from 'cors';

//routes
import authRoutes from './modules/auth/auth.routes';
import courseRoutes from './modules/courses/course.routes';
import chapterRoutes from './modules/courses/chapter.routes';
import assignmentRoutes from './modules/assignments/course-assignment.routes';
import progressRoutes from './modules/progress/chapter-progress.routes';
import certificateRoutes from './modules/certificates/certificate.routes';
import studentRoutes from './modules/students/student.routes';
import mentorRoutes from './modules/mentors/mentor.routes';
import adminRoutes from './modules/admin/admin.routes';

const app = express();

app.use(cors({
    origin: 'https://internship-learning-management-system-k5ir.onrender.com',
    credentials: true
}));

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/courses', chapterRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/mentors', mentorRoutes);
app.use('/api/admin', adminRoutes);


app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});

export default app;