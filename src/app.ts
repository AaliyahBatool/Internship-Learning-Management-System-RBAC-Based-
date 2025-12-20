import express from 'express';

//routes
import authRoutes from './modules/auth/auth.routes';
import courseRoutes from './modules/courses/course.routes';
import chapterRoutes from './modules/courses/chapter.routes';
import assignmentRoutes from './modules/assignments/course-assignment.routes';

const app = express();

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/courses', chapterRoutes);
app.use('/api/assignments', assignmentRoutes);

app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});

export default app;