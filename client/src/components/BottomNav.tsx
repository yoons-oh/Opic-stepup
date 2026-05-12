import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', icon: '🏠', label: '홈', exact: true },
  { path: '/learn', icon: '📖', label: '학습', exact: false },
  { path: '/mock-exam', icon: '📋', label: '모의고사', exact: false },
  { path: '/records', icon: '📊', label: '기록', exact: false },
  { path: '/my', icon: '👤', label: '마이', exact: false },
];

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (item: typeof navItems[0]) => {
    if (item.exact) return location.pathname === item.path;
    return location.pathname.startsWith(item.path);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40 safe-area-bottom">
      <div className="max-w-lg mx-auto flex">
        {navItems.map(item => {
          const active = isActive(item);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex-1 flex flex-col items-center py-2.5 text-xs font-medium transition-colors ${
                active ? 'text-primary' : 'text-gray-400'
              }`}
            >
              <span className="text-xl mb-0.5">{item.icon}</span>
              <span>{item.label}</span>
              {active && (
                <span className="absolute bottom-0 w-6 h-0.5 rounded-full" style={{ background: 'var(--color-primary)' }} />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
