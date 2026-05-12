import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { LearnPage } from './pages/LearnPage';
import { QuestionDetailPage } from './pages/QuestionDetailPage';
import { RecordPracticePage } from './pages/RecordPracticePage';
import { AIFeedbackPage } from './pages/AIFeedbackPage';
import { StudyRecordsPage } from './pages/StudyRecordsPage';
import { MockExamPage } from './pages/MockExamPage';
import { MyPage } from './pages/MyPage';

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-surface)' }}>
    <div className="text-center">
      <div className="text-5xl mb-3" style={{ animation: 'bounce 1s infinite' }}>🎤</div>
      <p className="text-gray-400 text-sm">불러오는 중...</p>
    </div>
  </div>
);

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  return user ? <>{children}</> : <Navigate to="/login" replace />;
};

const AppRoutes: React.FC = () => {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage />} />

      <Route path="/" element={<PrivateRoute><HomePage /></PrivateRoute>} />
      <Route path="/onboarding" element={<PrivateRoute><OnboardingPage /></PrivateRoute>} />
      <Route path="/learn" element={<PrivateRoute><LearnPage /></PrivateRoute>} />
      <Route path="/questions/:id" element={<PrivateRoute><QuestionDetailPage /></PrivateRoute>} />
      <Route path="/record/:id" element={<PrivateRoute><RecordPracticePage /></PrivateRoute>} />
      <Route path="/feedback/:id" element={<PrivateRoute><AIFeedbackPage /></PrivateRoute>} />
      <Route path="/records" element={<PrivateRoute><StudyRecordsPage /></PrivateRoute>} />
      <Route path="/mock-exam" element={<PrivateRoute><MockExamPage /></PrivateRoute>} />
      <Route path="/my" element={<PrivateRoute><MyPage /></PrivateRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => (
  <BrowserRouter>
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  </BrowserRouter>
);

export default App;
