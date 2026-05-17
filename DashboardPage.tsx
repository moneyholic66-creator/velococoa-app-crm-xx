import React from 'react';
import DashboardHeader from '../components/DashboardHeader';
import SalesPipeline from '../components/SalesPipeline';
import MarketingAnalytics from '../components/MarketingAnalytics';
import TaskPanel from '../components/TaskPanel';
import ActivityTimeline from '../components/ActivityTimeline';
import AccountingOverview from '../components/AccountingOverview';
import { motion } from 'motion/react';

export default function DashboardPage({ onNavigate }: { onNavigate?: (tab: string) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <DashboardHeader />
      
      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 xl:col-span-8">
          <SalesPipeline onOpenCRM={() => onNavigate?.('crm')} />
        </div>
        
        <div className="col-span-12 xl:col-span-4">
          <div className="h-full bg-cocoa-800 rounded-3xl overflow-hidden shadow-lg border border-cocoa-500/10">
            <TaskPanel onOpenTasks={() => onNavigate?.('tasks')} />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <MarketingAnalytics />
        </div>

        <div className="col-span-12 lg:col-span-4">
          <ActivityTimeline />
        </div>

        <div className="col-span-12">
          <AccountingOverview onOpenAccounting={() => onNavigate?.('accounting')} />
        </div>
      </div>
    </motion.div>
  );
}
