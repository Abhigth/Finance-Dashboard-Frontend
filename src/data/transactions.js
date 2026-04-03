import { subDays } from 'date-fns';

const merchants = [
  { name: 'Apple Store', category: 'Shopping', type: 'expense' },
  { name: 'Whole Foods', category: 'Food', type: 'expense' },
  { name: 'Uber', category: 'Transport', type: 'expense' },
  { name: 'Tech Corp', category: 'Salary', type: 'income' },
  { name: 'Upwork', category: 'Freelance', type: 'income' },
  { name: 'Netflix', category: 'Subscriptions', type: 'expense' },
  { name: 'Spotify', category: 'Subscriptions', type: 'expense' },
  { name: 'Comcast', category: 'Utilities', type: 'expense' },
  { name: 'City Hospital', category: 'Healthcare', type: 'expense' },
  { name: 'AMC Theatres', category: 'Entertainment', type: 'expense' },
  { name: 'CVS Pharmacy', category: 'Healthcare', type: 'expense' },
  { name: 'Acme Property', category: 'Housing', type: 'expense' },
  { name: 'Amazon', category: 'Shopping', type: 'expense' },
];

export const transactions = Array.from({ length: 45 }).map((_, i) => {
  const m = merchants[Math.floor(Math.random() * merchants.length)];
  const amount = (Math.random() * (m.type === 'income' ? 3000 : 200) + 5).toFixed(2);
  return {
    id: `txn_${1000 + i}`,
    // Spread across last 180 days (6 months)
    date: subDays(new Date(), Math.floor(Math.random() * 180)).toISOString(),
    amount: parseFloat(amount),
    category: m.category,
    type: m.type,
    description: `Payment to ${m.name}`,
    merchant: m.name
  };
}).sort((a, b) => new Date(b.date) - new Date(a.date));
