import express from 'express';

//routes
import authRoutes from './modules/auth/auth.routes';

const app = express();

app.use(express.json());
app.use('/api/auth', authRoutes);

app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});

export default app;
