import { FileQuestion } from 'lucide-react';

export const EmptyState = ({ message = "No records found matching your criteria" }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-full bg-[var(--bg-input)] flex items-center justify-center mb-4 text-[var(--text-muted)]">
        <FileQuestion size={32} />
      </div>
      <h3 className="text-lg font-outfit font-semibold text-[var(--text-primary)]">No Data Available</h3>
      <p className="text-[var(--text-secondary)] mt-1 max-w-sm text-sm">{message}</p>
    </div>
  );
};
