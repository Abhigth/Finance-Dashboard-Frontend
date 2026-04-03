import { NavLink } from 'react-router-dom';
import { Home, PieChart, CreditCard, Users, Settings, Bell, ChevronDown } from 'lucide-react';

export const Sidebar = () => {
  const navItems = [
    { name: 'Overview', path: '/', icon: Home },
    { name: 'Transactions', path: '/transactions', icon: CreditCard, badge: '3' },
    { name: 'Insights', path: '/insights', icon: PieChart },
    { name: 'Customers', path: '/customers', icon: Users },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-[220px] bg-[var(--bg-sidebar)] border-r border-[var(--border)] flex flex-col transition-all duration-300 hidden md:flex">
      {/* Logo Area */}
      <div className="flex items-center px-6 h-20">
        <div className="grid grid-cols-2 gap-1 w-9 h-9 mr-3 shrink-0">
          <div className="bg-[var(--accent-green)] rounded-sm"></div>
          <div className="bg-white rounded-sm"></div>
          <div className="bg-gray-500 rounded-sm"></div>
          <div className="bg-white rounded-sm"></div>
        </div>
        <span className="font-outfit font-semibold text-lg hover:text-[var(--accent-green)] transition-colors">Finance Dashboard</span>
      </div>

      {/* Nav Menu */}
      <div className="flex-1 px-4 py-4 space-y-1">
        <div className="text-[0.7rem] uppercase tracking-wider text-[var(--text-muted)] font-mono px-2 mb-4">Main Menu</div>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center justify-between px-3 h-10 rounded-lg transition-all duration-150 group ${isActive
                ? 'bg-[var(--bg-input)] text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]'
              }`
            }
          >
            <div className="flex items-center gap-3">
              <item.icon size={20} className="shrink-0" />
              <span className="text-[0.875rem] font-medium font-geist">{item.name}</span>
            </div>
            {item.badge && (
              <span className="bg-[var(--accent-green-dim)] text-white text-[0.7rem] font-mono px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}

        {/* Settings Submenu Placeholder */}
        <div className="mt-8">
          <div className="text-[0.7rem] uppercase tracking-wider text-[var(--text-muted)] font-mono px-2 mb-2 mt-6">Settings</div>
          <button className="w-full flex items-center justify-between px-3 h-10 text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)] rounded-lg transition-all">
            <div className="flex items-center gap-3">
              <Settings size={20} />
              <span className="text-[0.875rem] font-medium font-geist">Preferences</span>
            </div>
          </button>
        </div>
      </div>

      {/* User Section Bottom */}
      <div className="p-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-3 px-2 py-2 hover:bg-[var(--bg-card-hover)] rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 shrink-0"></div>
          <div className="flex flex-col flex-1 overflow-hidden">
            <span className="text-sm font-medium text-[var(--text-primary)] truncate">Abhijith B</span>
            <span className="text-[0.7rem] text-[var(--text-secondary)] truncate">Pro Plan </span>
          </div>
          <ChevronDown size={16} className="text-[var(--text-muted)] mt-1" />
        </div>
      </div>
    </aside>
  );
};
