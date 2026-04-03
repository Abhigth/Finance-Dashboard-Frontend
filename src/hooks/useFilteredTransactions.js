import { useState, useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';

export const useFilteredTransactions = () => {
  const { transactions } = useFinanceStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, income, expense
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filtered = useMemo(() => {
    let result = transactions;
    if (filterType !== 'all') {
      result = result.filter(t => t.type === filterType);
    }
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(t => 
        t.merchant.toLowerCase().includes(lower) || 
        t.category.toLowerCase().includes(lower)
      );
    }
    return result;
  }, [transactions, searchTerm, filterType]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return {
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType,
    currentPage,
    setCurrentPage,
    totalPages,
    paginatedData,
    filteredData: filtered
  };
};
