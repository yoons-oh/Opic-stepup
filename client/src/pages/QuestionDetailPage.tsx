import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LevelBadge } from '../components/LevelBadge';
import { DifficultyStars } from '../components/DifficultyStars';
import { questions } from '../data/questions';
import type { QuestionType } from '../types';

const typeLabels: Record<QuestionType, string> = {
  describe: '묘사', experience: '경험', compare: '비교',
  roleplay: '롤플레이', unexpected: '돌발', advanced: '심화',
};

type Tab = 'listen' | 'mine' | 'sample';

export const QuestionDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const question = questions.find(q => q.id === id);

  const [tab, setTab] = useState<Tab>('listen');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showKo, setShowKo] = useState(false);
  const [showExpressions, setShowExpressions] = useState(false);

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-surface)' }}>
        <div className="text-center text-gray-400">
          <div className="text-4xl mb-3">😕</div>
          <p>문제를 찾을 수 없어요</p>
          <button onClick={() => navigate(-1)} className="btn-primary mt-4">돌아가기</button>
        </div>
      </div>
    );
  }

  const speak = (text: string, rate = 1) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const eng = voices.find(v => v.lang.startsWith('en'));
    if (eng) u.voice = eng;
    u.onstart = () => setIsSpeaking(true);
    u.onend = () => setIsSpeaking(false);
    u.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(u);
  };

  const stop = () => { window.speechSynthesis.cancel(); setIsSpeaking(false); };

  const expectedTime = question.expectedDuration
    ? `${question.expectedDuration - 15} ~ ${question.expectedDuration + 15}초`
    : '60 ~ 90초';

  return (
    <div className="min-h-screen pb-8" style={{ background: 'var(--color-surface)' }}>
      {/* 헤더 */}
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-gray-400 text-xl font-bold">‹</button>
          <h1 className="font-bold text-gray-800 flex-1">문제 상세 & 답변 듣기</h1>
          <div className="flex items-center gap-1.5">
            <LevelBadge level={question.level} size="sm" />
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold bg-gray-100 text-gray-600`}>
              {typeLabels[question.type]}
            </span>
          </div>
        </div>
      </div>

      {/* 탭 */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-lg mx-auto flex">
          {([['listen', '답변 듣기'], ['mine', '내 답변'], ['sample', '모범 답변']] as [Tab, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                tab === key ? 'border-primary text-primary' : 'border-transparent text-gray-400'
              }`}
              style={tab === key ? { borderColor: 'var(--color-primary)', color: 'var(--color-primary)' } : {}}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-5 space-y-4">
        {/* 문제 카드 */}
        <div className="card p-5" style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))' }}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <LevelBadge level={question.level} size="sm" />
                <span className="text-xs text-white opacity-70">목표 등급</span>
              </div>
              <p className="text-white font-bold leading-relaxed">{question.question}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-3">
            <span className="text-white text-xs opacity-70">예상 답변 시간: {expectedTime}</span>
            <DifficultyStars difficulty={question.difficulty} />
          </div>
        </div>

        {/* 탭 컨텐츠 */}
        {tab === 'listen' && (
          <div className="space-y-4">
            {/* TTS 버튼 */}
            <div className="card p-5">
              <p className="text-sm text-gray-500 mb-4 text-center">모범 답변을 TTS로 들어보세요</p>
              <div className="flex gap-3">
                <button
                  onClick={() => isSpeaking ? stop() : speak(question.sampleAnswer, 1)}
                  className="flex-1 py-3 rounded-2xl font-bold text-sm transition-all active:scale-95 text-white"
                  style={{ background: isSpeaking ? '#ef4444' : 'var(--color-primary)' }}
                >
                  {isSpeaking ? '⏹ 정지' : '🔊 전체 듣기'}
                </button>
                <button
                  onClick={() => speak(question.sampleAnswer, 0.7)}
                  className="flex-1 py-3 rounded-2xl font-bold text-sm transition-all active:scale-95 border-2"
                  style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
                >
                  🐢 느리게 듣기 (0.7x)
                </button>
              </div>
            </div>

            {/* 모범 답변 텍스트 */}
            <div className="card p-5">
              <p className="text-sm text-gray-700 leading-relaxed">{question.sampleAnswer}</p>
            </div>

            {/* 한국어 해석 토글 */}
            <div className="card p-4">
              <button
                onClick={() => setShowKo(!showKo)}
                className="w-full flex items-center justify-between"
              >
                <span className="text-sm font-bold text-gray-700">🇰🇷 한국어 해석 보기</span>
                <span className={`text-sm transition-transform ${showKo ? 'rotate-180' : ''}`}>▼</span>
              </button>
              {showKo && (
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                  {question.questionKo}에 대한 답변입니다.<br />
                  <span className="text-xs text-gray-400">(상세 한국어 해석은 추후 업데이트 예정)</span>
                </p>
              )}
            </div>

            {/* 핵심 표현 */}
            <div className="card p-4">
              <button
                onClick={() => setShowExpressions(!showExpressions)}
                className="w-full flex items-center justify-between"
              >
                <span className="text-sm font-bold text-gray-700">💡 핵심 표현 보기 ({question.keywords.length}개)</span>
                <span className={`text-sm transition-transform ${showExpressions ? 'rotate-180' : ''}`}>▼</span>
              </button>
              {showExpressions && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {question.keywords.map(kw => (
                    <span key={kw} className="px-3 py-1.5 rounded-xl text-sm font-medium text-white" style={{ background: 'var(--color-primary)' }}>
                      {kw}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* 녹음 버튼 */}
            <button
              onClick={() => navigate(`/record/${question.id}`)}
              className="btn-primary w-full py-4 text-base"
            >
              🎤 내 답변 녹음하기
            </button>
          </div>
        )}

        {tab === 'mine' && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🎤</div>
            <p className="text-gray-600 font-bold mb-2">아직 녹음된 답변이 없어요</p>
            <p className="text-sm text-gray-400 mb-6">1분 동안 자유롭게 답변해보세요</p>
            <button
              onClick={() => navigate(`/record/${question.id}`)}
              className="btn-primary px-8 py-4"
            >
              지금 녹음하기
            </button>
          </div>
        )}

        {tab === 'sample' && (
          <div className="space-y-4">
            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-800">모범 답변</h3>
                <button
                  onClick={() => speak(question.sampleAnswer)}
                  className="text-xs px-3 py-1.5 rounded-full text-white font-bold"
                  style={{ background: 'var(--color-primary)' }}
                >
                  🔊 듣기
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{question.sampleAnswer}</p>
            </div>

            {question.hints && question.hints.length > 0 && (
              <div className="card p-4">
                <h3 className="font-bold text-gray-700 mb-3">🧩 답변 힌트</h3>
                <ul className="space-y-2">
                  {question.hints.map((hint, i) => (
                    <li key={i} className="text-sm text-gray-600 flex gap-2">
                      <span style={{ color: 'var(--color-primary)' }}>•</span>{hint}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={() => navigate(`/record/${question.id}`)}
              className="btn-primary w-full py-4"
            >
              🎤 직접 연습하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
