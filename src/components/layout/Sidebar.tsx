import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Briefcase } from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'לוח בקרה', icon: LayoutDashboard },
  { to: '/candidates', label: 'מועמדים', icon: Users },
];

export function Sidebar() {
  return (
    <aside className="fixed top-0 right-0 h-full w-60 bg-white border-l border-slate-200 flex flex-col z-30">
      <div className="px-5 py-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Briefcase size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">מערכת גיוס</p>
            <p className="text-xs text-slate-500">ניהול מועמדים</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors mb-1 ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-slate-200">
        <p className="text-xs text-slate-400">מערכת גיוס עובדים v1.0</p>
      </div>
    </aside>
  );
}
