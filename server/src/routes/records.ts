import { Router } from 'express';
import { supabase } from '../lib/supabase.js';

export const recordsRouter = Router();

// GET /api/records?userId=xxx
recordsRouter.get('/', async (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: 'userId required' });

  const { data, error } = await supabase
    .from('study_records')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  return res.json(data);
});

// GET /api/records/stats?userId=xxx
recordsRouter.get('/stats', async (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: 'userId required' });

  const { data, error } = await supabase
    .from('study_records')
    .select('duration, self_score, created_at')
    .eq('user_id', userId);

  if (error) return res.status(500).json({ error: error.message });

  const total = data?.length || 0;
  const totalMinutes = Math.floor((data?.reduce((acc, r) => acc + r.duration, 0) || 0) / 60);
  const avgScore = total
    ? (data!.reduce((acc, r) => acc + r.self_score, 0) / total).toFixed(1)
    : null;

  return res.json({ total, totalMinutes, avgScore });
});
