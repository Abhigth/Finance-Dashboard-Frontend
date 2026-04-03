import { Search, Bell, MessageSquare, Plus } from 'lucide-react';
import { useFinanceStore } from '../../store/useFinanceStore';

export const Topbar = () => {
  const { role, setRole } = useFinanceStore();

  const toggleRole = () => {
    setRole(role === 'Admin' ? 'Viewer' : 'Admin');
  };

  return (
    <header className="h-20 border-b border-[var(--border)] bg-[var(--bg-root)]/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-10">
      {/* Search Bar */}
      <div className="flex-1 max-w-[380px]">
        <div className="relative group">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--accent-green)] transition-colors" />
          <input 
            type="text" 
            placeholder="Search transactions, customers..." 
            className="w-full h-10 bg-[var(--bg-input)] text-[var(--text-primary)] rounded-full pl-10 pr-4 text-sm font-geist focus:outline-none focus:ring-1 focus:ring-[var(--accent-green)]/50 transition-all placeholder:text-[var(--text-muted)]"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Role Switcher Pill */}
        <button 
          onClick={toggleRole}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-input)] hover:bg-[var(--bg-card-hover)] transition-colors border border-[var(--border)]"
          title="Toggle Role (Demo Mode)"
        >
          <div className={`w-2 h-2 rounded-full ${role === 'Admin' ? 'bg-[var(--accent-green)]' : 'bg-gray-400'}`}></div>
          <span className="text-[0.8rem] font-mono font-medium text-[var(--text-secondary)]">{role}</span>
        </button>

        <div className="w-px h-6 bg-[var(--border)] mx-1"></div>

        <button className="relative p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--accent-red)] rounded-full border-2 border-[var(--bg-root)]"></span>
        </button>
        <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] rounded-full transition-colors hidden sm:block">
          <MessageSquare size={20} />
        </button>

        {role === 'Admin' && (
          <button className="ml-2 flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors shadow-sm active:scale-95 duration-150">
            <Plus size={18} />
            <span>Create</span>
          </button>
        )}
      </div>
    </header>
  );
};
