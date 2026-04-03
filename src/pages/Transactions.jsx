import { useFilteredTransactions } from '../hooks/useFilteredTransactions';
import { FilterBar } from '../components/transactions/FilterBar';
import { TransactionTable } from '../components/transactions/TransactionTable';
import { EmptyState } from '../components/ui/EmptyState';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Transactions = () => {
  const {
    searchTerm, setSearchTerm,
    filterType, setFilterType,
    currentPage, setCurrentPage,
    totalPages, paginatedData, filteredData
  } = useFilteredTransactions();

  return (
    <div className="h-full w-full max-w-7xl mx-auto">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-outfit font-bold tracking-tight">Transactions</h1>
          <p className="text-[var(--text-secondary)] text-sm font-geist mt-1">Manage and view all your historical transactions here.</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <FilterBar 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm}
          filterType={filterType} 
          setFilterType={setFilterType}
          filteredData={filteredData}
        />

        {paginatedData.length > 0 ? (
          <>
            <TransactionTable paginatedData={paginatedData} />
            
            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 px-2">
                <span className="text-[var(--text-secondary)] text-sm font-geist">
                  Showing Page {currentPage} of {totalPages}
                </span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-white hover:bg-[var(--bg-card-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button 
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-white hover:bg-[var(--bg-card-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <EmptyState />
        )}
      </motion.div>
    </div>
  );
};
