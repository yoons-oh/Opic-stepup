import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';
import { LevelBadge } from '../components/LevelBadge';
import { BottomNav } from '../components/BottomNav';
import { questions } from '../data/questions';
import type { OPIcLevel } from '../types';

interface RecordRow {
  id: string;
  question_id: string;
  audio_url: string | null;
  duration: number;
  self_score: number;
  note: string | null;
  created_at: string;
}

const scoreEmoji = ['', '😞', '😐', '🙂', '😊', '🤩'];

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

export const StudyRecordsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [records, setRecords] = useState<RecordRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const { data } = await supabase
        .from('study_records')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      setRecords(data || []);
      setLoading(false);
    };
    load();
  }, [user]);

  const totalMinutes = Math.floor(records.reduce((acc, r) => acc + r.duration, 0) / 60);
  const avgScore = records.length
    ? (records.reduce((acc, r) => acc + r.self_score, 0) / records.length).toFixed(1)
    : '—';

  const levelCounts: Record<string, number> = {};
  records.forEach(r => {
    const q = questions.find(q => q.id === r.question_id);
    if (q) levelCounts[q.level] = (levelCounts[q.level] || 0) + 1;
  });

  return (
    <div className="min-h-screen bg-surface pb-20">
      {/* 헤더 */}
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <h1 className="font-bold text-gray-800">📊 학습 기록</h1>
      </div>

      <div className="max-w-lg mx-auto px-5 py-5 space-y-4">
        {/* 요약 통계 */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card p-4 text-center">
            <div className="text-2xl font-bold text-primary">{records.length}</div>
            <div className="text-xs text-gray-500 mt-1">총 연습</div>
          </div>
          <div className="card p-4 text-center">
            <div className="text-2xl font-bold text-primary">{totalMinutes}</div>
            <div className="text-xs text-gray-500 mt-1">총 분(min)</div>
          </div>
          <div className="card p-4 text-center">
            <div className="text-2xl font-bold text-primary">{avgScore}</div>
            <div className="text-xs text-gray-500 mt-1">평균 점수</div>
          </div>
        </div>

        {/* 레벨별 분포 */}
        {records.length > 0 && (
          <div className="card p-4">
            <h2 className="text-sm font-bold text-gray-700 mb-3">레벨별 연습 횟수</h2>
            <div className="flex gap-2 flex-wrap">
              {(['IL', 'IM', 'IH', 'AL'] as OPIcLevel[]).map(level => (
                <div key={level} className="flex items-center gap-1.5">
                  <LevelBadge level={level} size="sm" />
                  <span className="text-sm font-bold text-gray-700">{levelCounts[level] || 0}회</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 기록 목록 */}
        <h2 className="font-bold text-gray-800 pt-2">최근 연습 기록</h2>

        {loading ? (
          <div className="text-center py-8 text-gray-400">불러오는 중...</div>
        ) : records.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <div className="text-4xl mb-3">📝</div>
            <p className="mb-4">아직 연습 기록이 없어요</p>
            <button
              onClick={() => navigate('/level-select')}
              className="btn-primary"
            >
              첫 연습 시작하기
            </button>
          </div>
        ) : (
          records.map(record => {
            const q = questions.find(q => q.id === record.question_id);
            const date = new Date(record.created_at).toLocaleDateString('ko-KR', {
              month: 'short', day: 'numeric',
            });
            const time = new Date(record.created_at).toLocaleTimeString('ko-KR', {
              hour: '2-digit', minute: '2-digit',
            });

            return (
              <div key={record.id} className="card p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    {q && <LevelBadge level={q.level} size="sm" />}
                    <span className="text-xs text-gray-400">{date} {time}</span>
                  </div>
                  <span className="text-xl">{scoreEmoji[record.self_score]}</span>
                </div>

                {q ? (
                  <p className="text-sm font-medium text-gray-700 mb-1 leading-snug">
                    {q.question}
                  </p>
                ) : (
                  <p className="text-sm text-gray-400">삭제된 문제</p>
                )}

                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-gray-400">⏱ {formatTime(record.duration)}</span>
                  {record.note && (
                    <span className="text-xs text-gray-500 truncate">📝 {record.note}</span>
                  )}
                </div>

                {record.audio_url && (
                  <audio src={record.audio_url} controls className="w-full mt-3 h-8" />
                )}

                {q && (
                  <button
                    onClick={() => navigate(`/questions/${q.id}`)}
                    className="text-xs text-primary hover:underline mt-2"
                  >
                    다시 연습하기 →
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      <BottomNav />
    </div>
  );
};
