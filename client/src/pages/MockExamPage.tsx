import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { questions } from '../data/questions';

const difficultyPresets = [
  { label: '3-3', min: 3, max: 3, description: '보통 수준' },
  { label: '4-4', min: 4, max: 4, description: '약간 어려움' },
  { label: '5-5', min: 5, max: 5, description: '어려움' },
  { label: '6-6', min: 6, max: 6, description: '최고 난이도' },
];

export const MockExamPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const timerRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const preset = difficultyPresets[selectedPreset];
  const examQuestions = questions
    .filter(q => q.difficulty >= preset.min && q.difficulty <= preset.max)
    .slice(0, 15);

  const startExam = () => {
    setStarted(true);
    setCurrentQ(0);
    startTimer();
  };

  const startTimer = () => {
    setTimeLeft(90);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { nextQuestion(); return 90; }
        return prev - 1;
      });
    }, 1000);
  };

  const nextQuestion = () => {
    if (currentQ + 1 >= examQuestions.length) {
      endExam();
    } else {
      setCurrentQ(q => q + 1);
      setTimeLeft(90);
    }
  };

  const endExam = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setStarted(false);
    navigate('/records');
  };

  if (!started) {
    return (
      <div className="min-h-screen pb-20" style={{ background: 'var(--color-surface)' }}>
        <div className="bg-white border-b border-gray-100 px-5 pt-10 pb-4">
          <div className="max-w-lg mx-auto">
            <h1 className="font-bold text-gray-800 text-lg">📋 실전 모의고사</h1>
          </div>
        </div>

        <div className="max-w-lg mx-auto px-5 py-5 space-y-4">
          {/* 소개 */}
          <div className="card p-5" style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
            <h2 className="text-white font-bold text-lg mb-2">실전처럼 연습하세요</h2>
            <ul className="text-white text-sm opacity-90 space-y-1">
              <li>✓ 실제 OPIc 구조 (1-15번)</li>
              <li>✓ 문제당 90초 제한</li>
              <li>✓ 자동 다음 문제 전환</li>
              <li>✓ 종료 후 기록 저장</li>
            </ul>
          </div>

          {/* 난이도 선택 */}
          <div className="card p-5">
            <h2 className="font-bold text-gray-800 mb-3">난이도 선택</h2>
            <div className="grid grid-cols-2 gap-3">
              {difficultyPresets.map((p, i) => (
                <button
                  key={p.label}
                  onClick={() => setSelectedPreset(i)}
                  className={`py-4 rounded-2xl border-2 font-bold transition-all text-center ${
                    selectedPreset === i ? 'text-white' : 'border-gray-100 bg-white text-gray-600'
                  }`}
                  style={selectedPreset === i ? { background: 'var(--color-primary)', borderColor: 'var(--color-primary)' } : {}}
                >
                  <div className="text-xl">{p.label}</div>
                  <div className="text-xs mt-0.5 font-normal opacity-70">{p.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 준비된 문제 */}
          <div className="card p-4">
            <p className="text-sm text-gray-500">
              선택된 난이도로 <strong className="text-gray-800">{examQuestions.length}개</strong>의 문제가 준비되었어요.
              {examQuestions.length < 15 && (
                <span className="text-orange-500"> (해당 난이도 문제가 15개 미만입니다)</span>
              )}
            </p>
          </div>

          <button
            onClick={startExam}
            disabled={examQuestions.length === 0}
            className="btn-primary w-full py-4 text-lg"
          >
            모의고사 시작 →
          </button>
        </div>

        <BottomNav />
      </div>
    );
  }

  const q = examQuestions[currentQ];
  const pct = (timeLeft / 90) * 100;
  const urgency = timeLeft <= 20;

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-surface)' }}>
      {/* 헤더 */}
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <div className="max-w-lg mx-auto">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>{currentQ + 1} / {examQuestions.length}</span>
            <button onClick={endExam} className="text-red-400 font-bold">종료</button>
          </div>
          {/* 진행바 */}
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${((currentQ + 1) / examQuestions.length) * 100}%`,
                background: 'var(--color-primary)',
              }}
            />
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-5 space-y-5">
        {/* 타이머 */}
        <div className="card p-4 text-center">
          <div className={`text-4xl font-bold mb-2 ${urgency ? 'text-red-500' : ''}`}
            style={!urgency ? { color: 'var(--color-primary)' } : {}}>
            {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${pct}%`,
                background: urgency ? '#ef4444' : 'var(--color-primary)',
              }}
            />
          </div>
        </div>

        {/* 문제 */}
        <div className="card p-6">
          <p className="text-sm text-gray-400 mb-3">{currentQ + 1}번 문제</p>
          <p className="text-lg font-bold text-gray-800 leading-relaxed">{q.question}</p>
          <p className="text-sm text-gray-400 mt-2">{q.questionKo}</p>
        </div>

        <button
          onClick={nextQuestion}
          className="btn-primary w-full py-4 text-base"
        >
          {currentQ + 1 >= examQuestions.length ? '시험 완료 ✓' : '다음 문제 →'}
        </button>
      </div>
    </div>
  );
};
