import { StatCard } from '../components/dashboard/StatCard';
import { DeviceCard } from '../components/dashboard/DeviceCard';
import { ProductViewChart } from '../components/dashboard/ProductViewChart';
import { ProductList } from '../components/dashboard/ProductList';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export const Dashboard = () => {
  return (
    <div className="h-full w-full max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-outfit font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-[var(--text-secondary)] text-sm font-geist mt-1">Welcome back, here's what's happening today.</p>
      </div>

      <motion.div 
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Center/Left Main Content (Flex-1 spanning 2 cols on xl) */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          <motion.div variants={itemVariants}>
            <StatCard />
          </motion.div>
          <motion.div variants={itemVariants}>
            <ProductViewChart />
          </motion.div>
        </div>

        {/* Right Sidebar (280px visual equiv, spans 1 col) */}
        <div className="flex flex-col gap-6">
          <motion.div variants={itemVariants}>
            <DeviceCard />
          </motion.div>
          <motion.div variants={itemVariants} className="flex-1">
            <ProductList />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
