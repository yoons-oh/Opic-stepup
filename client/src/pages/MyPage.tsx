import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BottomNav } from '../components/BottomNav';
import { LevelBadge } from '../components/LevelBadge';
import type { OPIcLevel, SurveyData } from '../types';

export const MyPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const nickname = user?.user_metadata?.nickname || user?.email?.split('@')[0] || '학습자';
  const surveyData: SurveyData | null = (() => {
    try { return JSON.parse(localStorage.getItem('surveyData') || 'null'); } catch { return null; }
  })();

  return (
    <div className="min-h-screen pb-20" style={{ background: 'var(--color-surface)' }}>
      <div className="bg-white border-b border-gray-100 px-5 pt-10 pb-4">
        <div className="max-w-lg mx-auto">
          <h1 className="font-bold text-gray-800 text-lg">👤 마이</h1>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-5 space-y-4">
        {/* 프로필 */}
        <div className="card p-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" style={{ background: 'var(--color-primary-light)' }}>
              👤
            </div>
            <div>
              <p className="font-bold text-gray-800 text-lg">{nickname}</p>
              <p className="text-sm text-gray-400">{user?.email}</p>
              {surveyData && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-400">목표:</span>
                  <LevelBadge level={surveyData.targetLevel as OPIcLevel} size="sm" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 나의 설정 */}
        {surveyData && (
          <div className="card p-5">
            <h2 className="font-bold text-gray-700 mb-3">나의 학습 설정</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">직업</span>
                <span className="font-medium text-gray-700">{surveyData.job}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">가족 형태</span>
                <span className="font-medium text-gray-700">{surveyData.familyType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">지역</span>
                <span className="font-medium text-gray-700">{surveyData.region}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">목표 등급</span>
                <LevelBadge level={surveyData.targetLevel as OPIcLevel} size="sm" />
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">문제 난이도</span>
                <span className="font-medium text-gray-700">{surveyData.difficulty}</span>
              </div>
              {surveyData.interests.length > 0 && (
                <div className="flex justify-between items-start">
                  <span className="text-gray-500">관심 주제</span>
                  <span className="font-medium text-gray-700 text-right max-w-[60%]">
                    {surveyData.interests.join(', ')}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 메뉴 */}
        <div className="card divide-y divide-gray-50">
          {[
            { icon: '⚙️', label: '학습 설정 변경', action: () => navigate('/onboarding') },
            { icon: '📊', label: '학습 기록', action: () => navigate('/records') },
            { icon: '📋', label: '모의고사', action: () => navigate('/mock-exam') },
          ].map(item => (
            <button
              key={item.label}
              onClick={item.action}
              className="w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition-colors text-left"
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm font-medium text-gray-700 flex-1">{item.label}</span>
              <span className="text-gray-300">›</span>
            </button>
          ))}
        </div>

        <button
          onClick={signOut}
          className="w-full py-3 text-sm font-bold text-red-400 hover:text-red-600 transition-colors"
        >
          로그아웃
        </button>
      </div>

      <BottomNav />
    </div>
  );
};
