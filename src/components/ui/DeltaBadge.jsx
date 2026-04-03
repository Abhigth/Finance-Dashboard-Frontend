import { TrendingUp, TrendingDown } from 'lucide-react';

export const DeltaBadge = ({ value, isPositive, text }) => {
  const Icon = isPositive ? TrendingUp : TrendingDown;
  const bgClass = isPositive ? 'bg-[var(--badge-green-bg)]' : 'bg-[var(--badge-red-bg)]';
  const textClass = isPositive ? 'text-[var(--badge-green-text)]' : 'text-[var(--badge-red-text)]';

  return (
    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${bgClass} ${textClass} w-fit`}>
      <Icon size={12} strokeWidth={3} />
      <span className="font-mono text-[0.75rem] font-semibold">{value}%</span>
      {text && <span className="font-geist text-[0.7rem] text-[var(--text-secondary)] ml-1">{text}</span>}
    </div>
  );
};
