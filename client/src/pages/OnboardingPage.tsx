import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { OPIcLevel, SurveyData } from '../types';

const TOTAL_STEPS = 5;

// Step 1 data
const jobOptions = ['직장인', '학생', '프리랜서', '무직', '주부', '기타'];
const familyOptions = ['1인 가구', '부부', '자녀 있음', '부모님과 동거', '기타'];
const regionOptions = ['서울', '경기/인천', '부산', '대구', '대전', '광주', '인천', '일산', '분당', '기타'];

// Step 2 data
const levels: { level: OPIcLevel; name: string; description: string }[] = [
  { level: 'IL',  name: 'IL (Starter)',    description: '기본 문장으로 말하는 단계' },
  { level: 'IM1', name: 'IM1 (Basic)',     description: '기본 문장으로 소통하는 단계' },
  { level: 'IM2', name: 'IM2 (Standard)', description: '이어진 문장을 말하는 단계' },
  { level: 'IM3', name: 'IM3 (Plus)',      description: '경험과 의견을 자연스럽게 말하는 단계' },
  { level: 'IH',  name: 'IH (Advanced)',   description: '구체적인 스토리를 유창하게 말하는 단계' },
  { level: 'AL',  name: 'AL (Premium)',    description: '프리, 비교, 문제해결까지 완벽히 말하는 단계' },
];

// Step 3 data
const difficultyInfo = [
  { d: 1, label: '매우 쉬움' }, { d: 2, label: '쉬움' },
  { d: 3, label: '보통' },      { d: 4, label: '약간 어려움' },
  { d: 5, label: '어려움' },    { d: 6, label: '매우 어려움' },
];

// Step 4 data
const interestGroups = [
  {
    group: '여가 활동',
    items: ['영화', '음악', '카페', '독서', '쇼핑', '게임'],
  },
  {
    group: '스포츠',
    items: ['골프', '헬스', '수영', '등산', '축구', '기타'],
  },
  {
    group: '일상/직장',
    items: ['출퇴근', '회의', '업무 스트레스', '재택근무', '점심시간'],
  },
  {
    group: '기타',
    items: ['AI 사용', '스마트폰', '유튜브', 'SNS', '온라인 쇼핑'],
  },
];

const recommendedDifficulty: Record<OPIcLevel, { label: string; range: string }> = {
  IL:  { label: '1~2단계를 추천해요!', range: '1 - 2' },
  IM1: { label: '2~3단계를 추천해요!', range: '2 - 3' },
  IM2: { label: '3~4단계를 추천해요!', range: '3 - 4' },
  IM3: { label: 'IM3 목표라면 3~5를 추천해요!', range: '3 - 5' },
  IH:  { label: 'IH 목표라면 5~5를 추천해요!', range: '5 - 5' },
  AL:  { label: 'AL 목표라면 5~6을 추천해요!', range: '5 - 6' },
};

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<SurveyData>({
    job: '',
    familyType: '',
    region: '',
    targetLevel: 'IH',
    difficulty: 5,
    interests: [],
  });

  const next = () => setStep(s => Math.min(s + 1, TOTAL_STEPS));
  const prev = () => setStep(s => Math.max(s - 1, 1));

  const toggleInterest = (item: string) => {
    setData(d => ({
      ...d,
      interests: d.interests.includes(item)
        ? d.interests.filter(i => i !== item)
        : [...d.interests, item],
    }));
  };

  const finish = () => {
    localStorage.setItem('surveyData', JSON.stringify(data));
    navigate('/learn');
  };

  const progress = (step / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-surface)' }}>
      {/* 헤더 */}
      <div className="bg-white border-b border-gray-100 px-5 py-4 max-w-lg mx-auto w-full">
        <div className="flex items-center gap-3 mb-3">
          {step > 1 && (
            <button onClick={prev} className="text-gray-400 hover:text-gray-600 font-bold">‹</button>
          )}
          <div className="flex-1">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>{stepTitle(step)}</span>
              <span>{step}/{TOTAL_STEPS}</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%`, background: 'var(--color-primary)' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 컨텐츠 */}
      <div className="flex-1 max-w-lg mx-auto w-full px-5 py-6 overflow-y-auto">
        {/* Step 1: 서베이 */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">서베이 하기</h2>
            <p className="text-sm text-gray-400 mb-6">나에 대한 정보를 선택해주세요</p>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">직업 (필수)</label>
                <div className="grid grid-cols-3 gap-2">
                  {jobOptions.map(j => (
                    <button
                      key={j}
                      onClick={() => setData(d => ({ ...d, job: j }))}
                      className={`py-3 rounded-2xl text-sm font-medium border-2 transition-all ${
                        data.job === j
                          ? 'border-primary text-primary font-bold'
                          : 'border-gray-100 bg-white text-gray-600'
                      }`}
                    >
                      {j}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">가족 형태 (필수)</label>
                <div className="grid grid-cols-2 gap-2">
                  {familyOptions.map(f => (
                    <button
                      key={f}
                      onClick={() => setData(d => ({ ...d, familyType: f }))}
                      className={`py-3 rounded-2xl text-sm font-medium border-2 transition-all ${
                        data.familyType === f
                          ? 'border-primary text-primary font-bold'
                          : 'border-gray-100 bg-white text-gray-600'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">사는 지역 (필수)</label>
                <select
                  value={data.region}
                  onChange={e => setData(d => ({ ...d, region: e.target.value }))}
                  className="input"
                >
                  <option value="">지역 선택</option>
                  {regionOptions.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: 목표 등급 */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">목표 등급 선택</h2>
            <p className="text-sm text-gray-400 mb-6">받고 싶은 목표 등급을 선택하세요</p>
            <div className="space-y-2">
              {levels.map(({ level, name, description }) => (
                <button
                  key={level}
                  onClick={() => setData(d => ({ ...d, targetLevel: level }))}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                    data.targetLevel === level
                      ? 'border-primary bg-primary-light'
                      : 'border-gray-100 bg-white'
                  }`}
                >
                  <span
                    className={`w-12 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      data.targetLevel === level ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {level}
                  </span>
                  <div>
                    <p className={`font-bold text-sm ${data.targetLevel === level ? 'text-primary' : 'text-gray-800'}`}>
                      {name}
                    </p>
                    <p className="text-xs text-gray-400">{description}</p>
                  </div>
                  {data.targetLevel === level && (
                    <span className="ml-auto text-primary">✓</span>
                  )}
                </button>
              ))}
            </div>
            {data.targetLevel && (
              <div className="mt-4 p-3 rounded-xl text-sm text-center font-medium" style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
                💡 {data.targetLevel} 목표라면 {recommendedDifficulty[data.targetLevel].range} 난이도를 추천해요!
              </div>
            )}
          </div>
        )}

        {/* Step 3: 문제 난이도 */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">문제 난이도 선택</h2>
            <p className="text-sm text-gray-400 mb-6">시험에서 선택할 문제 난이도예요</p>
            <div className="grid grid-cols-3 gap-3 mb-5">
              {difficultyInfo.map(({ d, label }) => (
                <button
                  key={d}
                  onClick={() => setData(prev => ({ ...prev, difficulty: d }))}
                  className={`py-4 rounded-2xl border-2 transition-all ${
                    data.difficulty === d
                      ? 'border-primary text-white font-bold'
                      : 'border-gray-100 bg-white text-gray-600'
                  }`}
                  style={data.difficulty === d ? { background: 'var(--color-primary)' } : {}}
                >
                  <div className="text-2xl font-bold">{d}</div>
                  <div className="text-xs mt-1">{label}</div>
                </button>
              ))}
            </div>
            <div className="p-4 rounded-2xl" style={{ background: 'var(--color-primary-light)' }}>
              <p className="text-sm font-bold mb-1" style={{ color: 'var(--color-primary)' }}>추천 조합</p>
              <p className="text-sm text-gray-600">
                목표 등급 <strong>{data.targetLevel}</strong>이라면{' '}
                <strong>난이도 {recommendedDifficulty[data.targetLevel].range}</strong>을 추천해요!
              </p>
              <p className="text-sm font-bold mt-2" style={{ color: 'var(--color-primary)' }}>
                선택한 조합: 목표 등급 {data.targetLevel} / 문제 난이도 {data.difficulty} - {data.difficulty}
              </p>
            </div>
          </div>
        )}

        {/* Step 4: 관심 주제 */}
        {step === 4 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">관심 주제 선택</h2>
            <p className="text-sm text-gray-400 mb-6">관심 주제를 선택하세요 (복수 선택 가능)</p>
            <div className="space-y-5">
              {interestGroups.map(group => (
                <div key={group.group}>
                  <p className="text-sm font-bold text-gray-500 mb-2">{group.group}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map(item => {
                      const selected = data.interests.includes(item);
                      return (
                        <button
                          key={item}
                          onClick={() => toggleInterest(item)}
                          className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all ${
                            selected
                              ? 'border-primary text-white'
                              : 'border-gray-200 bg-white text-gray-600'
                          }`}
                          style={selected ? { background: 'var(--color-primary)' } : {}}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            {data.interests.length > 0 && (
              <p className="mt-4 text-sm text-gray-500">
                선택됨: <span className="font-bold" style={{ color: 'var(--color-primary)' }}>{data.interests.join(', ')}</span>
              </p>
            )}
          </div>
        )}

        {/* Step 5: 요약 및 생성 */}
        {step === 5 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">요약 확인</h2>
            <p className="text-sm text-gray-400 mb-6">내 정보를 기반으로 맞춤 문제를 만들어드릴게요</p>

            <div className="card p-5 space-y-4 mb-5">
              <h3 className="font-bold text-gray-700">나의 정보</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-gray-400 text-xs">직업</p>
                  <p className="font-bold text-gray-700">{data.job || '미입력'}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-gray-400 text-xs">가족 형태</p>
                  <p className="font-bold text-gray-700">{data.familyType || '미입력'}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-gray-400 text-xs">사는 지역</p>
                  <p className="font-bold text-gray-700">{data.region || '미입력'}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-gray-400 text-xs">목표 등급</p>
                  <p className="font-bold" style={{ color: 'var(--color-primary)' }}>{data.targetLevel} (Advanced)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 col-span-2">
                  <p className="text-gray-400 text-xs">문제 난이도</p>
                  <p className="font-bold" style={{ color: 'var(--color-primary)' }}>{data.difficulty} - {data.difficulty}</p>
                </div>
              </div>

              {data.interests.length > 0 && (
                <div>
                  <p className="text-gray-400 text-xs mb-2">관심 주제</p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.interests.map(i => (
                      <span key={i} className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: 'var(--color-primary)' }}>
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <p className="text-sm text-gray-500 text-center mb-4">
              위 정보를 기반으로 맞춤 문제를 {data.difficulty} 난이도로 생성합니다.
            </p>

            <button
              onClick={finish}
              className="btn-primary w-full py-4 text-lg"
            >
              🚀 문제 생성하기
            </button>
          </div>
        )}
      </div>

      {/* 다음 버튼 (step 5 제외) */}
      {step < TOTAL_STEPS && (
        <div className="max-w-lg mx-auto w-full px-5 pb-8 pt-4 bg-white border-t border-gray-100">
          <button
            onClick={next}
            disabled={!canProceed(step, data)}
            className="btn-primary w-full py-4 text-base"
          >
            다음
          </button>
        </div>
      )}
    </div>
  );
};

function stepTitle(step: number): string {
  return ['서베이 하기', '목표 등급 선택', '문제 난이도 선택', '관심 주제 선택', '요약 및 생성'][step - 1] || '';
}

function canProceed(step: number, data: SurveyData): boolean {
  if (step === 1) return !!data.job && !!data.familyType && !!data.region;
  if (step === 2) return !!data.targetLevel;
  if (step === 3) return !!data.difficulty;
  if (step === 4) return data.interests.length > 0;
  return true;
}
