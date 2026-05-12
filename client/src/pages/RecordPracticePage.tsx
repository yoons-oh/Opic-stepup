import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';
import { questions } from '../data/questions';
import { LevelBadge } from '../components/LevelBadge';
import { Toast } from '../components/Toast';

type RecordState = 'idle' | 'countdown' | 'recording' | 'reviewing' | 'saving';

const TARGET_SECONDS = 60;

export const RecordPracticePage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const question = questions.find(q => q.id === id);

  const [recordState, setRecordState] = useState<RecordState>('idle');
  const [countdown, setCountdown] = useState(3);
  const [elapsed, setElapsed] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [selfScore, setSelfScore] = useState(3);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [waveAmplitude, setWaveAmplitude] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number>(0);

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
  }, [audioUrl]);

  const animateWave = (analyser: AnalyserNode) => {
    const data = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      setWaveAmplitude(Math.min(avg / 128, 1));
      animFrameRef.current = requestAnimationFrame(tick);
    };
    tick();
  };

  const startCountdown = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setRecordState('countdown');
      setCountdown(3);
      let count = 3;
      const t = setInterval(() => {
        count--;
        setCountdown(count);
        if (count === 0) { clearInterval(t); startRecording(stream); }
      }, 1000);
    } catch {
      setToast({ message: '마이크 접근 권한이 필요해요', type: 'error' });
    }
  };

  const startRecording = (stream: MediaStream) => {
    chunksRef.current = [];

    // 파형 분석기
    const ctx = new AudioContext();
    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    analyserRef.current = analyser;
    animateWave(analyser);

    const mr = new MediaRecorder(stream);
    mediaRecorderRef.current = mr;
    mr.ondataavailable = e => { if (e.data.size > 0) chunksRef.current.push(e.data); };
    mr.onstop = () => {
      cancelAnimationFrame(animFrameRef.current);
      setWaveAmplitude(0);
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      setAudioUrl(URL.createObjectURL(blob));
      stream.getTracks().forEach(t => t.stop());
      setRecordState('reviewing');
    };
    mr.start(100);
    setRecordState('recording');
    setElapsed(0);
    timerRef.current = setInterval(() => {
      setElapsed(prev => {
        if (prev >= 180) { stopRecording(); return prev; }
        return prev + 1;
      });
    }, 1000);
  };

  const stopRecording = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    mediaRecorderRef.current?.stop();
  }, []);

  const handleSave = async () => {
    if (!user || !question) return;
    setRecordState('saving');
    try {
      let uploadedUrl: string | undefined;
      if (chunksRef.current.length > 0) {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const fileName = `${user.id}/${question.id}_${Date.now()}.webm`;
        const { error } = await supabase.storage.from('recordings').upload(fileName, blob);
        if (!error) {
          const { data } = supabase.storage.from('recordings').getPublicUrl(fileName);
          uploadedUrl = data.publicUrl;
        }
      }
      await supabase.from('study_records').insert({
        user_id: user.id,
        question_id: question.id,
        audio_url: uploadedUrl,
        duration: elapsed,
        self_score: selfScore,
        note: note || null,
      });
      navigate(`/feedback/${question.id}`, { state: { questionId: question.id, duration: elapsed, selfScore } });
    } catch {
      setToast({ message: '저장에 실패했어요', type: 'error' });
      setRecordState('reviewing');
    }
  };

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const pct = Math.min((elapsed / TARGET_SECONDS) * 100, 100);

  if (!question) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-surface)' }}>
      <button onClick={() => navigate(-1)} className="btn-primary">돌아가기</button>
    </div>
  );

  return (
    <div className="min-h-screen pb-8" style={{ background: 'var(--color-surface)' }}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* 헤더 */}
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-gray-400 text-xl font-bold">‹</button>
          <h1 className="font-bold text-gray-800 flex-1">내 답변 녹음</h1>
          <LevelBadge level={question.level} size="sm" />
        </div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-5 space-y-4">
        {/* 문제 */}
        <div className="card p-4 text-white" style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))' }}>
          <p className="text-xs opacity-70 mb-1">문제</p>
          <p className="font-bold leading-relaxed text-sm">{question.question}</p>
          <p className="text-xs opacity-60 mt-1">{question.questionKo}</p>
        </div>

        {/* 녹음 영역 */}
        <div className="card p-6 text-center">
          {recordState === 'idle' && (
            <>
              <div className="text-6xl mb-4">🎤</div>
              <p className="text-gray-600 mb-2 font-bold">준비되면 녹음을 시작하세요</p>
              <p className="text-sm text-gray-400 mb-6">1분 동안 자유롭게 답변하세요</p>
              <button onClick={startCountdown} className="btn-primary px-10 py-4 text-lg">
                녹음 시작
              </button>
            </>
          )}

          {recordState === 'countdown' && (
            <div className="py-6">
              <p className="text-gray-500 mb-4 text-sm">잠시 후 녹음 시작...</p>
              <div className="text-8xl font-bold" style={{ color: 'var(--color-primary)' }}>{countdown}</div>
            </div>
          )}

          {recordState === 'recording' && (
            <>
              {/* 타이머 */}
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>{fmt(elapsed)}</span>
                <span>{fmt(TARGET_SECONDS)}</span>
              </div>
              {/* 진행바 */}
              <div className="h-2 bg-gray-100 rounded-full mb-4 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, background: pct >= 100 ? '#22c55e' : 'var(--color-primary)' }}
                />
              </div>

              {/* 파형 시각화 */}
              <div className="flex items-center justify-center gap-1 h-16 mb-4">
                {Array.from({ length: 20 }).map((_, i) => {
                  const h = 8 + waveAmplitude * 48 * (0.5 + 0.5 * Math.sin((Date.now() / 100 + i) * 0.5));
                  return (
                    <div
                      key={i}
                      className="w-1.5 rounded-full transition-all duration-75"
                      style={{
                        height: `${Math.max(8, h)}px`,
                        background: 'var(--color-primary)',
                        opacity: 0.6 + waveAmplitude * 0.4,
                      }}
                    />
                  );
                })}
              </div>

              <p className="text-sm text-gray-400 mb-4">녹음 중... 1분 동안 자유롭게 답변하세요</p>
              <button
                onClick={stopRecording}
                className="px-8 py-3 rounded-2xl font-bold text-white text-sm active:scale-95"
                style={{ background: '#ef4444' }}
              >
                ⏹ 녹음 완료
              </button>
            </>
          )}

          {(recordState === 'reviewing' || recordState === 'saving') && audioUrl && (
            <>
              <div className="text-4xl mb-2">✅</div>
              <p className="font-bold text-gray-700 mb-1">녹음 완료!</p>
              <p className="text-sm text-gray-400 mb-4">총 {fmt(elapsed)} 녹음됨</p>
              <audio src={audioUrl} controls className="w-full mb-4" />
              <button
                onClick={() => { setAudioUrl(null); setRecordState('idle'); setElapsed(0); }}
                className="text-sm text-gray-400 hover:text-gray-600"
              >
                🔄 다시 녹음하기
              </button>
            </>
          )}
        </div>

        {/* 자기 평가 */}
        {(recordState === 'reviewing' || recordState === 'saving') && (
          <div className="card p-5 space-y-4">
            <h3 className="font-bold text-gray-800">자기 평가</h3>
            <div>
              <p className="text-sm text-gray-500 mb-2">오늘 답변은 어땠나요?</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(score => (
                  <button
                    key={score}
                    onClick={() => setSelfScore(score)}
                    className={`flex-1 py-3 rounded-xl text-xl transition-all ${
                      selfScore === score ? 'scale-110 shadow-lg' : 'bg-gray-50'
                    }`}
                    style={selfScore === score ? { background: 'var(--color-primary-light)' } : {}}
                  >
                    {['😞', '😐', '🙂', '😊', '🤩'][score - 1]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700 block mb-1">메모 (선택)</label>
              <textarea
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="오늘 연습 메모를 남겨보세요"
                className="input resize-none h-20 text-sm"
              />
            </div>
            <button
              onClick={handleSave}
              disabled={recordState === 'saving'}
              className="btn-primary w-full py-4"
            >
              {recordState === 'saving' ? '분석 중...' : '🤖 AI 피드백 받기'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
