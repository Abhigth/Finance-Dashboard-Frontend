import { useFinanceStore } from '../../store/useFinanceStore';
import { formatCurrency } from '../../utils/formatCurrency';
import { format } from 'date-fns';
import { Edit2, Trash2 } from 'lucide-react';

export const TransactionTable = ({ paginatedData }) => {
  const { role, deleteTransaction } = useFinanceStore();

  return (
    <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border)] overflow-hidden overflow-x-auto shadow-sm">
      <table className="w-full text-left border-collapse min-w-[700px]">
        <thead>
          <tr className="border-b border-[var(--border)] bg-[var(--bg-input)]/50 text-[var(--text-secondary)] text-[0.8rem] uppercase tracking-wider font-mono">
            <th className="p-4 font-semibold">Date</th>
            <th className="p-4 font-semibold">Merchant</th>
            <th className="p-4 font-semibold">Category</th>
            <th className="p-4 font-semibold">Type</th>
            <th className="p-4 flex items-center justify-end font-semibold">Amount</th>
            {role === 'Admin' && <th className="p-4 font-semibold w-24">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {paginatedData.map((txn) => (
            <tr key={txn.id} className="hover:bg-[var(--bg-card-hover)] transition-colors group">
              <td className="p-4 text-sm text-[var(--text-secondary)]">
                {format(new Date(txn.date), 'MMM dd, yyyy')}
              </td>
              <td className="p-4 text-sm font-semibold text-[var(--text-primary)] max-w-[200px] truncate" title={txn.merchant}>
                {txn.merchant}
              </td>
              <td className="p-4">
                <span className="bg-[var(--bg-input)] text-[var(--text-secondary)] text-[0.75rem] px-2.5 py-1 rounded-md font-medium border border-[var(--border)]">
                  {txn.category}
                </span>
              </td>
              <td className="p-4">
                <span className={`text-[0.7rem] uppercase tracking-widest font-mono font-bold px-2 py-0.5 rounded-sm ${
                  txn.type === 'income' 
                    ? 'bg-[var(--badge-green-bg)] text-[var(--badge-green-text)]' 
                    : 'bg-[#2E2E31] text-[var(--text-secondary)]'
                }`}>
                  {txn.type}
                </span>
              </td>
              <td className={`p-4 text-right font-mono font-bold text-[0.95rem] ${
                txn.type === 'income' ? 'text-[var(--accent-green)]' : 'text-[var(--text-primary)]'
              }`}>
                {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
              </td>
              {role === 'Admin' && (
                <td className="p-4">
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-[var(--text-muted)] hover:text-white hover:bg-[#3A3A3D] rounded-md transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => deleteTransaction(txn.id)}
                      className="p-1.5 text-[var(--text-muted)] hover:text-[var(--accent-red)] hover:bg-[#450A0A] rounded-md transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
