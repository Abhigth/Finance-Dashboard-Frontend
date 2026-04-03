import { Card } from '../ui/Card';
import { DeltaBadge } from '../ui/DeltaBadge';
import { Avatar } from '../ui/Avatar';
import { Wallet, ArrowDownRight, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useEffect, useState } from 'react';

const AnimatedNumber = ({ value, isCurrency }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    
    let totalDuration = 1000;
    let startTime = null;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / totalDuration, 1);
      // easeOutExpo
      const easing = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayValue(start + (end - start) * easing);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [value]);

  return (
    <span className="font-outfit font-bold text-[2.5rem] tracking-tight text-[var(--text-primary)]">
      {isCurrency ? formatCurrency(displayValue) : Math.round(displayValue).toLocaleString()}
    </span>
  );
};

export const StatCard = () => {
  const DropdownPill = () => (
    <button className="flex items-center gap-2 bg-[var(--bg-input)] hover:bg-[var(--bg-card-hover)] px-3 py-1.5 rounded-lg transition-colors text-[0.8rem] text-[var(--text-secondary)] font-medium">
      Last 7 days
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="opacity-70">
        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );

  return (
    <Card title="Overview" action={<DropdownPill />}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
        {/* Stat 1 */}
        <div className="flex flex-col gap-2 p-4 bg-[var(--bg-card-hover)] rounded-xl">
          <div className="flex items-center gap-2 text-[var(--text-secondary)] mb-1">
            <Wallet size={16} />
            <span className="font-geist text-sm">Total Balance</span>
          </div>
          <AnimatedNumber value={124892.50} isCurrency={true} />
          <DeltaBadge value={12.5} isPositive={true} text="vs last month" />
        </div>

        {/* Stat 2 */}
        <div className="flex flex-col gap-2 p-4 bg-[var(--bg-card-hover)] rounded-xl">
          <div className="flex items-center gap-2 text-[var(--text-secondary)] mb-1">
            <ArrowDownRight size={16} className="text-[var(--accent-red)]" />
            <span className="font-geist text-sm">Monthly Expenses</span>
          </div>
          <AnimatedNumber value={3450.00} isCurrency={true} />
          <DeltaBadge value={4.2} isPositive={false} text="vs last month" />
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-6 border-t border-[var(--border)] pt-5 flex items-center justify-between">
        <div>
          <h4 className="font-outfit text-lg font-semibold text-[var(--text-primary)]">You are on track to save 20% this month!</h4>
          <p className="font-geist text-sm text-[var(--text-secondary)] mt-1">Keep up the great work. Your cashflow remains positive.</p>
        </div>
        <div className="flex items-center">
          <div className="flex -space-x-3">
             <Avatar name="John D" colorClass="bg-blue-500 border-2 border-[var(--bg-card)] w-10 h-10" />
             <Avatar name="Sarah W" colorClass="bg-pink-500 border-2 border-[var(--bg-card)] w-10 h-10" />
             <Avatar name="Mike T" colorClass="bg-green-500 border-2 border-[var(--bg-card)] w-10 h-10" />
             <Avatar name="Emily R" colorClass="bg-amber-500 border-2 border-[var(--bg-card)] w-10 h-10" />
             <div className="w-10 h-10 rounded-full bg-[var(--bg-input)] border-2 border-[var(--bg-card)] flex items-center justify-center relative cursor-pointer hover:bg-[var(--bg-card-hover)] transition-colors group z-10">
                <ArrowRight size={16} className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]" />
             </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
