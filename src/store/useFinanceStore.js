import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { transactions as initialTransactions } from '../data/transactions';

export const useFinanceStore = create(
  persist(
    (set) => ({
      role: 'Admin', // 'Admin' | 'Viewer'
      transactions: initialTransactions,

      setRole: (role) => set({ role }),

      addTransaction: (transaction) => set((state) => ({
        transactions: [transaction, ...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date))
      })),

      updateTransaction: (id, updatedFields) => set((state) => ({
        transactions: state.transactions.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
      })),

      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id)
      })),
      
      resetTransactions: () => set({ transactions: initialTransactions })
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);
