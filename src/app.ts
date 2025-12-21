import express from 'express';

//routes
import authRoutes from './modules/auth/auth.routes';
import courseRoutes from './modules/courses/course.routes';
import chapterRoutes from './modules/courses/chapter.routes';
import assignmentRoutes from './modules/assignments/course-assignment.routes';
import progressRoutes from './modules/progress/chapter-progress.routes';

const app = express();

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/courses', chapterRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/progress', progressRoutes);



app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});

export default app;

//student id : 694700fdff93ec1360f19ef6
// student jwt : eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDcwMGZkZmY5M2VjMTM2MGYxOWVmNiIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzY2MjYxMDQ2LCJleHAiOjE3NjYzNDc0NDZ9.D4PYhN1IkIVdU24rjkqSpsg36utsm3JQtWSfOzKg51I
// mentor jwt : eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDcwMzMyMjQ1YTI2NjFhYzFlMjYyMSIsInJvbGUiOiJtZW50b3IiLCJpYXQiOjE3NjYyNjE1NjMsImV4cCI6MTc2NjM0Nzk2M30.LM28BjEI3ZBuu_yW8OcDC80VgZeZetBBlsbbzE_pPpY
// courseId : 69470366ff93ec1360f19eff
