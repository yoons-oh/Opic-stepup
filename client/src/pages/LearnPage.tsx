import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { LevelBadge } from '../components/LevelBadge';
import { DifficultyStars } from '../components/DifficultyStars';
import { questions } from '../data/questions';
import type { QuestionType, SurveyData } from '../types';

const typeLabels: Record<QuestionType, string> = {
  describe: '묘사', experience: '경험', compare: '비교',
  roleplay: '롤플레이', unexpected: '돌발', advanced: '심화',
};

const typeColors: Record<QuestionType, string> = {
  describe: 'bg-blue-100 text-blue-700',
  experience: 'bg-green-100 text-green-700',
  compare: 'bg-purple-100 text-purple-700',
  roleplay: 'bg-yellow-100 text-yellow-700',
  unexpected: 'bg-red-100 text-red-700',
  advanced: 'bg-orange-100 text-orange-700',
};

const tabs: { key: string; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'describe', label: '묘사' },
  { key: 'experience', label: '경험' },
  { key: 'compare', label: '비교' },
  { key: 'roleplay', label: '롤플레이' },
  { key: 'unexpected', label: '돌발' },
  { key: 'advanced', label: '심화' },
];

export const LearnPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');

  const surveyData: SurveyData | null = (() => {
    try { return JSON.parse(localStorage.getItem('surveyData') || 'null'); } catch { return null; }
  })();

  const filtered = useMemo(() => {
    return questions.filter(q => {
      if (activeTab !== 'all' && q.type !== activeTab) return false;
      if (search && !q.question.toLowerCase().includes(search.toLowerCase()) &&
          !q.questionKo.includes(search)) return false;
      return true;
    });
  }, [activeTab, search]);

  const recommended = useMemo(() => {
    if (!surveyData) return questions.slice(0, 5);
    return questions.filter(q =>
      q.level === surveyData.targetLevel && q.difficulty === surveyData.difficulty
    ).slice(0, 5);
  }, [surveyData]);

  return (
    <div className="min-h-screen pb-20" style={{ background: 'var(--color-surface)' }}>
      {/* 헤더 */}
      <div className="bg-white border-b border-gray-100 px-5 pt-10 pb-3">
        <div className="max-w-lg mx-auto">
          <h1 className="font-bold text-gray-800 text-lg mb-3">📖 학습</h1>
          {surveyData && (
            <div className="flex items-center gap-2 mb-3">
              <LevelBadge level={surveyData.targetLevel} size="sm" />
              <span className="text-xs text-gray-400">목표 · 난이도 {surveyData.difficulty}</span>
              <button
                onClick={() => navigate('/onboarding')}
                className="ml-auto text-xs px-3 py-1 rounded-full border border-gray-200 text-gray-500"
              >
                변경
              </button>
            </div>
          )}
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="문제 검색..."
            className="input text-sm"
          />
        </div>
      </div>

      {/* 탭 */}
      <div className="bg-white border-b border-gray-100 overflow-x-auto">
        <div className="max-w-lg mx-auto flex px-3">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-400'
              }`}
              style={activeTab === tab.key ? { borderColor: 'var(--color-primary)', color: 'var(--color-primary)' } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-4 space-y-4">
        {/* 맞춤 추천 (검색/필터 없을 때) */}
        {activeTab === 'all' && !search && surveyData && recommended.length > 0 && (
          <div>
            <h2 className="font-bold text-gray-800 mb-2">⭐ 나의 맞춤 문제</h2>
            <div className="space-y-2">
              {recommended.map((q, i) => (
                <button
                  key={q.id}
                  onClick={() => navigate(`/questions/${q.id}`)}
                  className="w-full card p-4 text-left active:scale-98 transition-all hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-gray-300 font-bold w-5 flex-shrink-0">{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <LevelBadge level={q.level} size="sm" />
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${typeColors[q.type]}`}>
                          {typeLabels[q.type]}
                        </span>
                        <DifficultyStars difficulty={q.difficulty} />
                      </div>
                      <p className="text-sm font-medium text-gray-800 leading-snug">{q.question}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{q.questionKo}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="border-t border-gray-100 mt-4 pt-4">
              <h2 className="font-bold text-gray-800 mb-2">📚 전체 문제 리스트</h2>
            </div>
          </div>
        )}

        {/* 전체 문제 목록 */}
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <div className="text-4xl mb-3">🔍</div>
            <p>해당하는 문제가 없어요</p>
          </div>
        ) : (
          filtered.map((q, i) => (
            <button
              key={q.id}
              onClick={() => navigate(`/questions/${q.id}`)}
              className="w-full card p-4 text-left active:scale-98 transition-all hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <span className="text-gray-300 font-bold w-5 flex-shrink-0 mt-0.5">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <LevelBadge level={q.level} size="sm" />
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${typeColors[q.type]}`}>
                      {typeLabels[q.type]}
                    </span>
                    <DifficultyStars difficulty={q.difficulty} />
                  </div>
                  <p className="text-sm font-medium text-gray-800 leading-snug">{q.question}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{q.questionKo}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {q.keywords.slice(0, 3).map(kw => (
                      <span key={kw} className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  );
};
