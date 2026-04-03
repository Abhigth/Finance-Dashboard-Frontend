import { Card } from '../components/ui/Card';
import { motion } from 'framer-motion';

export const Insights = () => {
  return (
    <div className="h-full w-full max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-outfit font-bold tracking-tight">Insights</h1>
        <p className="text-[var(--text-secondary)] text-sm font-geist mt-1">Deep dive into your spending habits and savings rate.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <Card noPadding className="p-5">
           <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-1">Highest Spend Category</h3>
           <div className="text-xl font-bold font-outfit mt-2">Shopping</div>
           <div className="text-[0.8rem] text-[var(--text-muted)] mt-1">Accounts for 35% of expenses</div>
        </Card>
        
        <Card noPadding className="p-5">
           <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-1">Savings Rate</h3>
           <div className="text-xl font-bold font-outfit mt-2 text-[var(--accent-green)]">24.5%</div>
           <div className="text-[0.8rem] text-[var(--text-muted)] mt-1">+2.1% from last month</div>
        </Card>
        
        <Card noPadding className="p-5">
           <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-1">Top Merchant</h3>
           <div className="text-xl font-bold font-outfit mt-2">Whole Foods</div>
           <div className="text-[0.8rem] text-[var(--text-muted)] mt-1">12 transactions this month</div>
        </Card>

        <Card noPadding className="p-5">
           <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-1">Monthly Cashflow</h3>
           <div className="text-xl font-bold font-outfit mt-2">Positive</div>
           <div className="text-[0.8rem] text-[var(--text-muted)] mt-1">Income exceeds expenses</div>
        </Card>
      </motion.div>
      
      <div className="mt-8">
        <Card title="Detailed Analytics" className="min-h-[400px]">
          <div className="flex items-center justify-center h-[300px] text-[var(--text-muted)] flex-col gap-3 border-2 border-dashed border-[var(--border)] rounded-xl">
             <div className="w-12 h-12 rounded-full bg-[var(--bg-input)] flex items-center justify-center">
                 <span className="font-mono text-xl">📈</span>
             </div>
             <p className="font-geist">Advanced analytics and charts visualization coming soon...</p>
          </div>
        </Card>
      </div>
    </div>
  );
};
