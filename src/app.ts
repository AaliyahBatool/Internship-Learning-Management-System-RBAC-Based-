import express from 'express';

//routes
import authRoutes from './modules/auth/auth.routes';
import courseRoutes from './modules/courses/course.routes';

const app = express();

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);

app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});

export default app;