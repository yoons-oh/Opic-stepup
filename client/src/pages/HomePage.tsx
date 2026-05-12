import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BottomNav } from '../components/BottomNav';
import { LevelBadge } from '../components/LevelBadge';
import { supabase } from '../lib/supabaseClient';
import type { OPIcLevel } from '../types';

// ─── 레벨 데이터 ────────────────────────────────────────
const levels: { level: OPIcLevel; name: string; desc: string }[] = [
  { level: 'IL',  name: 'IL  (Starter)',    desc: '기본 문장으로 말하는 단계' },
  { level: 'IM1', name: 'IM1 (Basic)',      desc: '기본 문장으로 소통하는 단계' },
  { level: 'IM2', name: 'IM2 (Standard)',   desc: '이어진 문장을 말하는 단계' },
  { level: 'IM3', name: 'IM3 (Plus)',       desc: '경험과 의견을 자연스럽게 말하는 단계' },
  { level: 'IH',  name: 'IH  (Advanced)',   desc: '구체적인 스토리를 유창하게 말하는 단계' },
  { level: 'AL',  name: 'AL  (Premium)',    desc: '비교·문제해결까지 완벽히 말하는 단계' },
];

// ─── 토픽 2단 구조 ───────────────────────────────────────
interface TopicGroup {
  id: string;
  emoji: string;
  label: string;
  subs: { id: string; label: string }[];
}

const topicGroups: TopicGroup[] = [
  {
    id: 'daily', emoji: '🏠', label: '일상생활',
    subs: [
      { id: 'home',     label: '집' },
      { id: 'cafe',     label: '카페' },
      { id: 'cooking',  label: '요리' },
      { id: 'shopping', label: '쇼핑' },
      { id: 'morning',  label: '아침 루틴' },
      { id: 'weekend',  label: '주말 활동' },
    ],
  },
  {
    id: 'travel', emoji: '✈️', label: '여행',
    subs: [
      { id: 'domestic',  label: '국내 여행' },
      { id: 'overseas',  label: '해외 여행' },
      { id: 'transport', label: '교통수단' },
      { id: 'hotel',     label: '숙박' },
      { id: 'food',      label: '현지 음식' },
      { id: 'solo',      label: '혼자 여행' },
    ],
  },
  {
    id: 'work', emoji: '💼', label: '직장',
    subs: [
      { id: 'meeting',  label: '회의·발표' },
      { id: 'remote',   label: '재택근무' },
      { id: 'team',     label: '동료·팀워크' },
      { id: 'project',  label: '프로젝트' },
      { id: 'career',   label: '커리어 목표' },
      { id: 'stress',   label: '업무 스트레스' },
    ],
  },
  {
    id: 'hobbies', emoji: '🎨', label: '취미',
    subs: [
      { id: 'sports',  label: '스포츠·운동' },
      { id: 'reading', label: '독서' },
      { id: 'movie',   label: '영화·드라마' },
      { id: 'music',   label: '음악' },
      { id: 'game',    label: '게임' },
      { id: 'art',     label: '미술·창작' },
    ],
  },
  {
    id: 'technology', emoji: '💻', label: '기술·IT',
    subs: [
      { id: 'smartphone', label: '스마트폰' },
      { id: 'sns',        label: 'SNS' },
      { id: 'ai',         label: 'AI 인공지능' },
      { id: 'shopping',   label: '온라인 쇼핑' },
      { id: 'youtube',    label: '유튜브' },
      { id: 'future',     label: '미래 기술' },
    ],
  },
  {
    id: 'health', emoji: '❤️', label: '건강',
    subs: [
      { id: 'exercise', label: '운동·피트니스' },
      { id: 'diet',     label: '식단 관리' },
      { id: 'sleep',    label: '수면' },
      { id: 'mental',   label: '정신 건강' },
      { id: 'hospital', label: '병원·의료' },
      { id: 'stress',   label: '스트레스' },
    ],
  },
  {
    id: 'culture', emoji: '🎭', label: '문화',
    subs: [
      { id: 'kpop',      label: 'K-pop·한류' },
      { id: 'food',      label: '음식 문화' },
      { id: 'tradition', label: '전통 문화' },
      { id: 'festival',  label: '축제·행사' },
      { id: 'compare',   label: '문화 비교' },
      { id: 'language',  label: '언어' },
    ],
  },
  {
    id: 'education', emoji: '📚', label: '교육',
    subs: [
      { id: 'school',   label: '학교 생활' },
      { id: 'uni',      label: '대학·전공' },
      { id: 'online',   label: '온라인 학습' },
      { id: 'english',  label: '영어 공부' },
      { id: 'system',   label: '교육 제도' },
      { id: 'career',   label: '직업 교육' },
    ],
  },
  {
    id: 'social', emoji: '👥', label: '사회',
    subs: [
      { id: 'friend',    label: '우정·인간관계' },
      { id: 'family',    label: '가족' },
      { id: 'sns',       label: 'SNS와 관계' },
      { id: 'issue',     label: '사회 이슈' },
      { id: 'volunteer', label: '봉사활동' },
      { id: 'community', label: '커뮤니티' },
    ],
  },
  {
    id: 'environment', emoji: '🌿', label: '환경',
    subs: [
      { id: 'climate',  label: '기후변화' },
      { id: 'recycle',  label: '재활용' },
      { id: 'energy',   label: '에너지' },
      { id: 'transport',label: '친환경 교통' },
      { id: 'diet',     label: '채식·친환경' },
      { id: 'policy',   label: '환경 정책' },
    ],
  },
];

// ─── 오늘의 목표 원형 ───────────────────────────────────
function GoalRing({ percent }: { percent: number }) {
  const r = 38, c = 2 * Math.PI * r;
  const offset = c * (1 - percent / 100);
  return (
    <svg width="88" height="88" className="rotate-[-90deg]">
      <circle cx="44" cy="44" r={r} fill="none" stroke="#f3f4f6" strokeWidth="9" />
      <circle cx="44" cy="44" r={r} fill="none"
        stroke="var(--color-primary)" strokeWidth="9"
        strokeDasharray={c} strokeDashoffset={offset}
        strokeLinecap="round" style={{ transition: 'stroke-dashoffset .5s' }} />
    </svg>
  );
}

function GoalItem({ label, cur, tgt }: { label: string; cur: number; tgt: number }) {
  const done = cur >= tgt;
  return (
    <div className="flex items-center gap-2">
      <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${done ? 'text-white' : 'border-2 border-gray-200'}`}
        style={done ? { background: 'var(--color-primary)' } : {}}>
        {done ? '✓' : ''}
      </span>
      <span className={`text-xs flex-1 ${done ? 'line-through text-gray-400' : 'text-gray-700'}`}>{label}</span>
      <span className="text-xs text-gray-400">{cur}/{tgt}</span>
    </div>
  );
}

// ─── 메인 컴포넌트 ──────────────────────────────────────
export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const [targetLevel, setTargetLevel] = useState<OPIcLevel>('IH');
  const [totalPractice, setTotalPractice] = useState(0);
  const [showLevelModal, setShowLevelModal] = useState(false);
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [selectedSub, setSelectedSub] = useState<{ topicId: string; subId: string; subLabel: string } | null>(null);

  const nickname = user?.user_metadata?.nickname || user?.email?.split('@')[0] || '학습자';

  useEffect(() => {
    const saved = localStorage.getItem('targetLevel') as OPIcLevel | null;
    if (saved) setTargetLevel(saved);

    if (!user) return;
    supabase.from('study_records')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .then(({ count }) => setTotalPractice(count || 0));
  }, [user]);

  const handleLevelSelect = (level: OPIcLevel) => {
    setTargetLevel(level);
    localStorage.setItem('targetLevel', level);
    setShowLevelModal(false);
  };

  const toggleTopic = (id: string) =>
    setExpandedTopic(prev => (prev === id ? null : id));

  const handleSubSelect = (topicId: string, subId: string, subLabel: string) => {
    setSelectedSub({ topicId, subId, subLabel });
  };

  const startLearn = () => {
    if (selectedSub) {
      navigate(`/learn?topic=${selectedSub.topicId}&sub=${selectedSub.subId}&level=${targetLevel}`);
    } else {
      navigate(`/learn?level=${targetLevel}`);
    }
  };

  const goalPercent = 0; // 실제로는 오늘 기록 기반 계산

  return (
    <div className="min-h-screen pb-20" style={{ background: 'var(--color-surface)' }}>

      {/* ── 목표 등급 모달 ── */}
      {showLevelModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center"
          style={{ background: 'rgba(0,0,0,0.45)' }}
          onClick={() => setShowLevelModal(false)}>
          <div className="w-full max-w-lg bg-white rounded-t-3xl p-6 pb-10"
            onClick={e => e.stopPropagation()}>
            <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-5" />
            <h2 className="font-bold text-gray-800 text-lg mb-1">목표 등급 설정</h2>
            <p className="text-xs text-gray-400 mb-4">선택한 등급 기준으로 문제 난이도가 조정돼요</p>
            <div className="space-y-2">
              {levels.map(({ level, name, desc }) => (
                <button key={level}
                  onClick={() => handleLevelSelect(level)}
                  className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border-2 transition-all text-left ${
                    targetLevel === level ? 'border-primary' : 'border-gray-100 bg-gray-50'
                  }`}
                  style={targetLevel === level ? { borderColor: 'var(--color-primary)', background: 'var(--color-primary-light)' } : {}}>
                  <LevelBadge level={level} size="md" />
                  <div className="flex-1">
                    <p className="font-bold text-sm text-gray-800">{name}</p>
                    <p className="text-xs text-gray-400">{desc}</p>
                  </div>
                  {targetLevel === level && (
                    <span className="font-bold" style={{ color: 'var(--color-primary)' }}>✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── 헤더 ── */}
      <div className="text-white px-5 pt-12 pb-5"
        style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))' }}>
        <div className="max-w-lg mx-auto">
          <p className="text-sm opacity-70 mb-0.5">
            {new Date().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' })}
          </p>
          <h1 className="text-xl font-bold mb-3">안녕하세요, {nickname}님! 👋</h1>
          <div className="flex items-center gap-2 flex-wrap">
            {/* 목표 등급 – 탭하면 모달 */}
            <button
              onClick={() => setShowLevelModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full active:scale-95 transition-all"
              style={{ background: 'rgba(255,255,255,0.22)' }}>
              <span className="text-xs opacity-80">목표 등급</span>
              <LevelBadge level={targetLevel} size="sm" />
              <span className="text-xs opacity-50">✎</span>
            </button>
            <span className="text-xs opacity-60 px-2 py-1.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.15)' }}>
              총 {totalPractice}회 연습
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-5 mt-4 space-y-4">

        {/* ── 오늘의 목표 ── */}
        <div className="card p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <GoalRing percent={goalPercent} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-base font-bold" style={{ color: 'var(--color-primary)' }}>{goalPercent}%</span>
                <span className="text-xs text-gray-400">달성</span>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              <p className="text-sm font-bold text-gray-800 mb-1">🔥 오늘의 목표</p>
              <GoalItem label="1분 답변 3개 연습하기" cur={0} tgt={3} />
              <GoalItem label="모의고사 1회 풀기" cur={0} tgt={1} />
              <GoalItem label="AI 피드백 받기" cur={0} tgt={3} />
            </div>
          </div>
        </div>

        {/* ── 토픽 선택 (2단) ── */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-800">🗂️ 토픽 선택</h2>
            {selectedSub && (
              <button onClick={() => setSelectedSub(null)}
                className="text-xs text-gray-400 hover:text-gray-600">초기화</button>
            )}
          </div>

          {selectedSub && (
            <div className="mb-3 flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold"
              style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
              <span>✅</span>
              <span>{topicGroups.find(t => t.id === selectedSub.topicId)?.label} → {selectedSub.subLabel}</span>
            </div>
          )}

          <div className="space-y-2">
            {topicGroups.map(topic => (
              <div key={topic.id}>
                {/* 상위 토픽 */}
                <button
                  onClick={() => toggleTopic(topic.id)}
                  className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-2xl transition-all active:scale-98 text-left ${
                    expandedTopic === topic.id
                      ? 'text-white'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                  }`}
                  style={expandedTopic === topic.id
                    ? { background: 'var(--color-primary)' } : {}}>
                  <span className="text-lg">{topic.emoji}</span>
                  <span className="font-bold text-sm flex-1">{topic.label}</span>
                  <span className={`text-xs transition-transform duration-200 ${expandedTopic === topic.id ? 'rotate-180 opacity-80' : 'opacity-40'}`}>
                    ▼
                  </span>
                </button>

                {/* 하위 토픽 */}
                {expandedTopic === topic.id && (
                  <div className="mt-2 ml-2 grid grid-cols-3 gap-1.5">
                    {topic.subs.map(sub => {
                      const isSelected = selectedSub?.topicId === topic.id && selectedSub?.subId === sub.id;
                      return (
                        <button
                          key={sub.id}
                          onClick={() => handleSubSelect(topic.id, sub.id, sub.label)}
                          className={`py-2.5 px-2 rounded-xl text-xs font-medium transition-all active:scale-95 border-2 ${
                            isSelected
                              ? 'text-white border-transparent'
                              : 'border-transparent text-gray-600 hover:border-primary'
                          }`}
                          style={isSelected
                            ? { background: 'var(--color-primary)' }
                            : { background: 'var(--color-primary-light)' }}>
                          {sub.label}
                        </button>
                      );
                    })}
                    <button
                      onClick={() => navigate(`/learn?topic=${topic.id}&level=${targetLevel}`)}
                      className="py-2.5 px-2 rounded-xl text-xs font-medium text-gray-400 bg-gray-100 col-span-3 hover:bg-gray-200 transition-all">
                      {topic.label} 전체 문제 보기 →
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── 학습 시작 ── */}
        <div className="card p-4">
          <h2 className="font-bold text-gray-800 mb-3">🚀 학습 시작</h2>
          <button
            onClick={startLearn}
            className="w-full text-white rounded-2xl p-4 text-left active:scale-95 transition-all mb-3"
            style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold">
                  {selectedSub ? `📚 ${selectedSub.subLabel} 학습 시작` : '📚 학습 시작'}
                </p>
                <p className="text-xs opacity-75 mt-0.5">
                  목표 {targetLevel}
                  {selectedSub ? ` · ${topicGroups.find(t => t.id === selectedSub.topicId)?.label} > ${selectedSub.subLabel}` : ' · 전체 토픽'}
                </p>
              </div>
              <span className="text-2xl">›</span>
            </div>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => navigate('/mock-exam')}
              className="rounded-2xl p-3 text-left active:scale-95 transition-all border-2"
              style={{ borderColor: 'var(--color-secondary)', background: '#fff5f7' }}>
              <div className="text-lg mb-0.5">📋</div>
              <div className="font-bold text-xs" style={{ color: 'var(--color-secondary)' }}>모의고사</div>
              <div className="text-xs text-gray-400">15문항 실전</div>
            </button>
            <button
              onClick={() => navigate('/onboarding')}
              className="rounded-2xl p-3 text-left active:scale-95 transition-all bg-gray-50 border-2 border-gray-100">
              <div className="text-lg mb-0.5">⚙️</div>
              <div className="font-bold text-xs text-gray-700">레벨 테스트</div>
              <div className="text-xs text-gray-400">나의 수준 확인</div>
            </button>
          </div>
        </div>

        <button onClick={signOut}
          className="w-full text-xs text-gray-400 py-2 text-center hover:text-gray-600">
          로그아웃
        </button>
      </div>

      <BottomNav />
    </div>
  );
};
