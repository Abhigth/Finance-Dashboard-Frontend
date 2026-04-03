import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export const Layout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[var(--bg-root)] flex text-[var(--text-primary)]">
      <Sidebar />
      <div className="flex-1 md:ml-[220px] flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 p-6 lg:p-8 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      
      {/* Mobile Bottom Nav Bar (simplified visual representation of collapse) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[var(--bg-sidebar)] border-t border-[var(--border)] z-20 flex justify-around items-center px-4">
          <p className="text-[10px] text-[var(--text-muted)] font-mono">Mobile nav here in real app</p>
      </div>
    </div>
  );
};
