import { Search, Filter, Download } from 'lucide-react';
import { useFinanceStore } from '../../store/useFinanceStore';

export const FilterBar = ({ 
  searchTerm, setSearchTerm, 
  filterType, setFilterType, 
  filteredData 
}) => {
  const { role } = useFinanceStore();

  const handleExport = () => {
    if (!filteredData.length) return;
    const headers = ['ID,Date,Merchant,Category,Type,Amount'];
    const rows = filteredData.map(t => 
      `${t.id},${new Date(t.date).toISOString().split('T')[0]},"${t.merchant}","${t.category}",${t.type},${t.amount}`
    );
    const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-[var(--bg-card)] p-4 rounded-xl border border-[var(--border)] mb-6">
      <div className="flex items-center gap-4 w-full sm:w-auto flex-1">
        <div className="relative w-full max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input 
            type="text" 
            placeholder="Search merchant or category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-10 bg-[var(--bg-input)] text-[var(--text-primary)] rounded-lg pl-9 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--accent-green)] transition-all"
          />
        </div>
        <div className="flex items-center bg-[var(--bg-input)] rounded-lg p-1 h-10 shrink-0">
          {['all', 'income', 'expense'].map(type => (
            <button 
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1 rounded-md text-xs font-semibold capitalize transition-colors ${
                filterType === type 
                  ? 'bg-[var(--bg-card-hover)] text-[var(--text-primary)] shadow-sm' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
      
      {role === 'Admin' && (
        <button 
          onClick={handleExport}
          className="flex items-center justify-center gap-2 h-10 px-4 bg-[var(--bg-input)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] rounded-lg transition-colors border border-[var(--border)] text-sm font-semibold w-full sm:w-auto"
        >
          <Download size={16} />
          <span>Export CSV</span>
        </button>
      )}
    </div>
  );
};
