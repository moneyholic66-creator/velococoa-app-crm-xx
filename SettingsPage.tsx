import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Bell, Shield, Save, Database } from 'lucide-react';
import { cn } from '../lib/utils';

const SETTING_TABS = [
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'integrations', label: 'Odoo Integrations', icon: Database },
  { id: 'security', label: 'Security', icon: Shield },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold text-cocoa-900">Settings & Preferences</h2>
        <p className="text-sm text-cocoa-500 font-medium">Manage your account, notifications, and system integrations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 space-y-2">
          {SETTING_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-xs font-bold uppercase tracking-widest",
                activeTab === tab.id 
                  ? "bg-cocoa-900 text-white shadow-lg shadow-cocoa-900/20" 
                  : "bg-white text-cocoa-500 hover:bg-cocoa-50 hover:text-cocoa-900"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="md:col-span-3">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-cocoa-500/10">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="flex items-center gap-6 pb-6 border-b border-cocoa-100">
                  <div className="w-20 h-20 bg-caramel rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-xl shadow-caramel/20">
                    VC
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-cocoa-900">Velo Cocoa Admin</h3>
                    <p className="text-xs text-cocoa-500 font-bold uppercase tracking-widest mt-1">Administrator</p>
                    <button className="mt-3 px-4 py-1.5 bg-cocoa-50 text-cocoa-700 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-cocoa-100 transition-all">Change Avatar</button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">Full Name</label>
                    <input type="text" defaultValue="Velo Cocoa Admin" className="w-full px-4 py-3 bg-cream-50 border border-cocoa-500/10 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-caramel" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">Email Address</label>
                    <input type="email" defaultValue="admin@velococoa.com" className="w-full px-4 py-3 bg-cream-50 border border-cocoa-500/10 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-caramel" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">Phone</label>
                    <input type="tel" defaultValue="+62 812-3456-7890" className="w-full px-4 py-3 bg-cream-50 border border-cocoa-500/10 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-caramel" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">Role</label>
                    <input type="text" defaultValue="Administrator" disabled className="w-full px-4 py-3 bg-cocoa-50 border border-cocoa-500/5 rounded-xl text-sm font-medium text-cocoa-400 cursor-not-allowed" />
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-cocoa-100 flex justify-end">
                  <button className="flex items-center gap-2 px-6 py-3 bg-caramel text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#B85C19] transition-all shadow-lg shadow-caramel/20">
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-cocoa-900 mb-4">Notification Preferences</h3>
                {['Email Notifications', 'Push Notifications', 'Weekly Digest', 'New Lead Alerts', 'Invoice Overdue Alerts'].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-cocoa-50">
                    <span className="text-sm font-medium text-cocoa-800">{item}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={i < 4} className="sr-only peer" />
                      <div className="w-11 h-6 bg-cocoa-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-caramel"></div>
                    </label>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'integrations' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-cocoa-900 mb-4">Odoo ERP Connection</h3>
                <div className="p-6 bg-green-50 border border-green-200 rounded-2xl flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-green-900">Connected to Odoo Server</h4>
                    <p className="text-xs text-green-700 mt-1">Host: v2.4.0-Premium Enterprise • Syncing is active</p>
                  </div>
                  <div className="px-3 py-1 bg-green-200 text-green-800 text-[10px] font-bold uppercase tracking-widest rounded-full">Active</div>
                </div>
                
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">Odoo Database URL</label>
                    <input type="text" defaultValue="https://odoo.velococoa.com" disabled className="w-full px-4 py-3 bg-cream-50 border border-cocoa-500/10 rounded-xl text-sm font-medium focus:outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">API Key</label>
                    <input type="password" defaultValue="*************************" disabled className="w-full px-4 py-3 bg-cream-50 border border-cocoa-500/10 rounded-xl text-sm font-medium focus:outline-none" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-cocoa-900 mb-4">Security Settings</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">Current Password</label>
                    <input type="password" placeholder="Enter current password" className="w-full px-4 py-3 bg-cream-50 border border-cocoa-500/10 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-caramel" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest">New Password</label>
                    <input type="password" placeholder="Enter new password" className="w-full px-4 py-3 bg-cream-50 border border-cocoa-500/10 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-caramel" />
                  </div>
                </div>
                <div className="pt-4 flex justify-end">
                  <button className="px-6 py-3 bg-cocoa-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-cocoa-800 transition-all shadow-lg shadow-cocoa-900/20">
                    Update Password
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
