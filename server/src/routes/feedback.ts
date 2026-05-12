import { Router } from 'express';

export const feedbackRouter = Router();

// POST /api/feedback/evaluate
// Body: { transcript: string, questionText: string, level: string }
feedbackRouter.post('/evaluate', async (req, res) => {
  const { transcript, questionText, level } = req.body;

  if (!transcript || !questionText) {
    return res.status(400).json({ error: 'transcript and questionText required' });
  }

  // Placeholder for AI feedback (can integrate Claude API here later)
  const wordCount = transcript.split(/\s+/).filter(Boolean).length;
  const sentenceCount = transcript.split(/[.!?]+/).filter(Boolean).length;
  const avgWordsPerSentence = sentenceCount > 0 ? (wordCount / sentenceCount).toFixed(1) : '0';

  const feedback = {
    wordCount,
    sentenceCount,
    avgWordsPerSentence,
    fluencyComment: wordCount < 30
      ? '조금 더 풍부하게 답변해보세요!'
      : wordCount < 60
      ? '적절한 길이의 답변이에요. 더 구체적으로 설명해보세요!'
      : '훌륭한 길이의 답변이에요!',
    level,
    suggestions: [
      '구체적인 예시를 들어 답변을 풍부하게 해보세요',
      '연결어 (however, in addition, for example)를 활용해보세요',
      '자신의 경험이나 의견을 명확히 표현해보세요',
    ],
  };

  return res.json(feedback);
});
