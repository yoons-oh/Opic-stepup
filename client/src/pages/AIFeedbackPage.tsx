import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface FeedbackState {
  questionId: string;
  duration: number;
  selfScore: number;
}

type FeedbackTab = 'overall' | 'pronunciation' | 'grammar' | 'structure';

const tabLabels: Record<FeedbackTab, string> = {
  overall: '종합 결과',
  pronunciation: '발음/유창성',
  grammar: '문법/어휘',
  structure: '구성',
};

function ScoreCircle({ score }: { score: number }) {
  const r = 52;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - score / 100);
  const color = score >= 80 ? '#22c55e' : score >= 60 ? 'var(--color-primary)' : '#ef4444';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="120" height="120" className="rotate-[-90deg]">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#f3f4f6" strokeWidth="12" />
        <circle
          cx="60" cy="60" r={r} fill="none"
          stroke={color} strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-gray-800">{score}</span>
        <span className="text-xs text-gray-400">/ 100</span>
      </div>
    </div>
  );
}

function CategoryBar({ label, score }: { label: string; score: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-600 w-20 flex-shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${score}%`, background: 'var(--color-primary)' }}
        />
      </div>
      <span className="text-sm font-bold text-gray-700 w-8 text-right">{score}</span>
    </div>
  );
}

export const AIFeedbackPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as FeedbackState | null;
  const [activeTab, setActiveTab] = useState<FeedbackTab>('overall');

  // 시뮬레이션된 AI 피드백 데이터 (실제로는 API에서 받아옴)
  const feedback = {
    predictedLevel: 'IM3 ~ IH',
    overallScore: 78,
    categories: {
      content: 80,
      vocabulary: 75,
      grammar: 70,
      pronunciation: 85,
      fluency: 78,
    },
    strengths: [
      '구체적인 경험과 예시를 잘 활용해요',
      '문장 연결이 자연스럽습니다',
      '발음과 억양이 안정적이에요',
    ],
    weaknesses: [
      '어휘 다양성을 조금 더 늘려보세요',
      '결론을 더 명확하게 마무리해보세요',
    ],
    suggestions: [
      '이유를 2~3개 더 확장해보세요',
      '흐름에 맞는 연결어를 더 사용해보세요 (However, In addition)',
      '고급 연결 표현을 더 연습해보세요',
    ],
  };

  return (
    <div className="min-h-screen pb-8" style={{ background: 'var(--color-surface)' }}>
      {/* 헤더 */}
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-gray-400 text-xl font-bold">‹</button>
          <h1 className="font-bold text-gray-800 flex-1">AI 피드백</h1>
          <span className="text-xs text-gray-400">{state ? `${Math.floor(state.duration / 60)}:${String(state.duration % 60).padStart(2, '0')} 녹음` : ''}</span>
        </div>
      </div>

      {/* 탭 */}
      <div className="bg-white border-b border-gray-100 overflow-x-auto">
        <div className="max-w-lg mx-auto flex">
          {(Object.keys(tabLabels) as FeedbackTab[]).map(key => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex-1 py-3 text-xs font-medium border-b-2 transition-colors whitespace-nowrap px-2 ${
                activeTab === key ? 'border-primary text-primary' : 'border-transparent text-gray-400'
              }`}
              style={activeTab === key ? { borderColor: 'var(--color-primary)', color: 'var(--color-primary)' } : {}}
            >
              {tabLabels[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-5 space-y-4">
        {/* 예상 등급 */}
        <div className="card p-4 text-center">
          <p className="text-sm text-gray-500 mb-1">예상 등급</p>
          <p className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>{feedback.predictedLevel}</p>
          <div className="flex justify-center gap-1 mt-2">
            {['IL', 'IM1', 'IM2', 'IM3', 'IH', 'AL'].map(l => (
              <div
                key={l}
                className={`px-2 py-1 text-xs rounded font-bold ${
                  ['IM3', 'IH'].includes(l) ? 'text-white' : 'bg-gray-100 text-gray-400'
                }`}
                style={['IM3', 'IH'].includes(l) ? { background: 'var(--color-primary)' } : {}}
              >
                {l}
              </div>
            ))}
          </div>
        </div>

        {activeTab === 'overall' && (
          <>
            {/* 종합 점수 */}
            <div className="card p-5 flex flex-col items-center">
              <p className="text-sm font-bold text-gray-700 mb-3">종합 점수</p>
              <ScoreCircle score={feedback.overallScore} />
              <div className="w-full mt-4 space-y-3">
                <CategoryBar label="내용 구성" score={feedback.categories.content} />
                <CategoryBar label="어휘 다양성" score={feedback.categories.vocabulary} />
                <CategoryBar label="문장 구조" score={feedback.categories.grammar} />
                <CategoryBar label="발음/억양" score={feedback.categories.pronunciation} />
                <CategoryBar label="유창성" score={feedback.categories.fluency} />
              </div>
            </div>

            {/* 강점 */}
            <div className="card p-4">
              <h3 className="font-bold text-green-600 mb-2">✅ 강점</h3>
              <ul className="space-y-1.5">
                {feedback.strengths.map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-green-500">•</span>{s}
                  </li>
                ))}
              </ul>
            </div>

            {/* 약점 */}
            <div className="card p-4">
              <h3 className="font-bold text-red-500 mb-2">⚠️ 약점</h3>
              <ul className="space-y-1.5">
                {feedback.weaknesses.map((w, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-red-400">•</span>{w}
                  </li>
                ))}
              </ul>
            </div>

            {/* 개선 제안 */}
            <div className="card p-4">
              <h3 className="font-bold text-gray-700 mb-2">💡 개선 제안</h3>
              <ul className="space-y-1.5">
                {feedback.suggestions.map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span style={{ color: 'var(--color-primary)' }}>•</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {activeTab === 'pronunciation' && (
          <div className="card p-5">
            <h3 className="font-bold text-gray-800 mb-3">발음 & 유창성 분석</h3>
            <ScoreCircle score={feedback.categories.pronunciation} />
            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p>• 전반적인 발음이 명확하고 안정적입니다</p>
              <p>• 영어 특유의 억양과 리듬감이 있습니다</p>
              <p>• 단어 간 연음 처리를 더 자연스럽게 해보세요</p>
            </div>
          </div>
        )}

        {activeTab === 'grammar' && (
          <div className="card p-5">
            <h3 className="font-bold text-gray-800 mb-3">문법 & 어휘 분석</h3>
            <ScoreCircle score={feedback.categories.grammar} />
            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p>• 기본 문법 구조는 안정적으로 구사합니다</p>
              <p>• 시제 일관성에 주의가 필요합니다</p>
              <p>• 고급 어휘를 더 활용해보세요 (specifically, particularly, in contrast)</p>
            </div>
          </div>
        )}

        {activeTab === 'structure' && (
          <div className="card p-5">
            <h3 className="font-bold text-gray-800 mb-3">구성 & 내용 분석</h3>
            <ScoreCircle score={feedback.categories.content} />
            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p>• 도입-본론-결론 구조가 명확합니다</p>
              <p>• 구체적인 예시를 1-2개 더 추가해보세요</p>
              <p>• 결론을 더 인상적으로 마무리해보세요</p>
            </div>
          </div>
        )}

        {/* 다시 연습 / 추천 문제 */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate(-1)}
            className="py-3 rounded-2xl font-bold text-sm border-2 transition-all active:scale-95"
            style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
          >
            🔄 다시 연습하기
          </button>
          <button
            onClick={() => navigate('/learn')}
            className="py-3 rounded-2xl font-bold text-sm text-white transition-all active:scale-95"
            style={{ background: 'var(--color-primary)' }}
          >
            추천 문제 풀기 →
          </button>
        </div>
      </div>
    </div>
  );
};
