import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { recordsRouter } from './routes/records.js';
import { feedbackRouter } from './routes/feedback.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/records', recordsRouter);
app.use('/api/feedback', feedbackRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
