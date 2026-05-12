import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { Toast } from '../components/Toast';

type Mode = 'login' | 'signup' | 'reset';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'error') => {
    setToast({ message, type });
  };

  const handleSubmit = async () => {
    if (!email) return showToast('이메일을 입력해주세요');
    if (mode !== 'reset' && !password) return showToast('비밀번호를 입력해주세요');
    if (mode === 'signup' && !nickname) return showToast('닉네임을 입력해주세요');

    setLoading(true);
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/');
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { nickname } },
        });
        if (error) throw error;
        showToast('회원가입 완료! 이메일을 확인해주세요 📧', 'success');
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) throw error;
        showToast('비밀번호 재설정 메일을 보냈어요 📧', 'success');
      }
    } catch (e: any) {
      const msgs: Record<string, string> = {
        'Invalid login credentials': '이메일 또는 비밀번호가 틀렸어요',
        'Email not confirmed': '이메일 인증이 필요해요',
        'User already registered': '이미 가입된 이메일이에요',
        'Password should be at least 6 characters': '비밀번호는 6자 이상이어야 해요',
      };
      showToast(msgs[e.message] || '오류가 발생했어요. 다시 시도해주세요');
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (error) showToast('구글 로그인에 실패했어요');
    setLoading(false);
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setToast(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light to-white flex items-center justify-center p-4">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="w-full max-w-md">
        {/* 로고 */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🎤</div>
          <h1 className="text-3xl font-bold text-gray-800">OPIc Stepup</h1>
          <p className="text-gray-500 mt-1 text-sm">AI와 함께하는 스피킹 훈련</p>
        </div>

        {/* 탭 */}
        {mode !== 'reset' && (
          <div className="flex bg-gray-100 rounded-2xl p-1 mb-5">
            <button
              onClick={() => switchMode('login')}
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                mode === 'login' ? 'bg-white text-primary shadow' : 'text-gray-500'
              }`}
            >
              로그인
            </button>
            <button
              onClick={() => switchMode('signup')}
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                mode === 'signup' ? 'bg-white text-primary shadow' : 'text-gray-500'
              }`}
            >
              회원가입
            </button>
          </div>
        )}

        {mode === 'reset' && (
          <div className="text-center mb-5">
            <h2 className="text-lg font-bold text-gray-800">🔑 비밀번호 찾기</h2>
            <p className="text-sm text-gray-500 mt-1">가입한 이메일로 재설정 링크를 보내드릴게요</p>
          </div>
        )}

        {/* 폼 */}
        <div className="card p-6 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">닉네임</label>
              <input
                type="text"
                value={nickname}
                onChange={e => setNickname(e.target.value)}
                placeholder="예: 김영어"
                className="input"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">이메일</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="이메일 입력"
              className="input"
            />
          </div>

          {mode !== 'reset' && (
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">비밀번호</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="비밀번호 입력 (6자 이상)"
                className="input"
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
            </div>
          )}

          {mode === 'login' && (
            <div className="text-right">
              <button
                onClick={() => switchMode('reset')}
                className="text-sm text-primary hover:underline"
              >
                비밀번호를 잊으셨나요?
              </button>
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? '처리 중...' :
              mode === 'login' ? '로그인' :
              mode === 'signup' ? '회원가입' : '재설정 메일 보내기'}
          </button>

          {mode === 'reset' && (
            <button
              onClick={() => switchMode('login')}
              className="w-full text-sm text-gray-500 hover:text-gray-700 py-2"
            >
              ← 로그인으로 돌아가기
            </button>
          )}

          {mode !== 'reset' && (
            <>
              <div className="relative my-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-2 bg-white text-gray-400">또는</span>
                </div>
              </div>
              <button
                onClick={handleGoogle}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 border-2 border-gray-200 rounded-2xl font-bold text-sm text-gray-700 hover:bg-gray-50 active:scale-95 transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google로 {mode === 'login' ? '로그인' : '가입'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
