import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Home, BarChart3, Clock } from 'lucide-react';

const tabs = [
  { to: '/', icon: Home, label: '首页' },
  { to: '/stats', icon: BarChart3, label: '统计' },
  { to: '/history', icon: Clock, label: '历史' },
];

export default function Layout() {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full max-w-lg mx-auto relative">
      <main className="flex-1 overflow-y-auto px-5 pb-4">
        <Outlet />
      </main>
      <nav className="flex justify-around items-center bg-white border-t border-divider" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
        {tabs.map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className="flex flex-col items-center gap-1 py-3 px-6 touch-target"
            >
              <Icon
                size={26}
                strokeWidth={active ? 2.5 : 1.5}
                color={active ? '#E8634A' : '#636E72'}
              />
              <span
                className="text-[16px] font-medium"
                style={{ color: active ? '#E8634A' : '#636E72' }}
              >
                {label}
              </span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
