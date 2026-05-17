import React, { useState } from 'react';
import { Mail, Lock, CheckCircle2, ArrowRight, Loader2, Sparkles, UserPlus, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function LoginPage() {
  const [email, setEmail] = useState('fatink1@gmail.com');
  const [password, setPassword] = useState('aspk60');
  const [dbName, setDbName] = useState('ASPK60');
  const [showDbField, setShowDbField] = useState(true);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: email, password, db: dbName })
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.showDbField) setShowDbField(true);
        throw new Error(data.error || 'Login failed');
      }

      localStorage.setItem('odoo_user', JSON.stringify(data));
      // Dispatch custom event to notify App.tsx
      window.dispatchEvent(new Event('storage'));
      window.location.reload(); // Quickest way to trigger App state update
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Authentication failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-caramel/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-cocoa-900/10 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-cocoa-900/10 border border-cocoa-500/10 overflow-hidden relative backdrop-blur-sm bg-white/90">
          <div className="p-10">
            <div className="flex flex-col items-center mb-10 text-center">
              <div className="w-16 h-16 bg-cocoa-900 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-cocoa-900/20 rotate-3 group hover:rotate-0 transition-transform">
                <Sparkles className="text-caramel w-8 h-8" />
              </div>
              <h1 className="text-3xl font-bold text-cocoa-900 tracking-tight flex items-center gap-2">
                <span className="font-serif">Velo</span> Cocoa
              </h1>
              <p className="text-cocoa-500 text-sm font-medium mt-2 uppercase tracking-widest">Enterprise ERP CRM</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-cocoa-500 uppercase tracking-widest pl-1">Odoo Login/Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cocoa-500 group-focus-within:text-caramel transition-colors" />
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. admin"
                    className="w-full bg-cream-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-caramel/20 outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[11px] font-bold text-cocoa-500 uppercase tracking-widest">Password</label>
                  {!isSignUp && <button type="button" className="text-[10px] font-bold text-caramel hover:underline">Forgot Password?</button>}
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cocoa-500 group-focus-within:text-caramel transition-colors" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-cream-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-caramel/20 outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <AnimatePresence>
                {(error || showDbField) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4"
                  >
                    {error && (
                      <p className="text-[11px] font-bold text-red-500 bg-red-50 p-3 rounded-xl border border-red-100">
                        {error}
                      </p>
                    )}
                    
                    {showDbField && (
                      <div className="space-y-2">
                        <label className="text-[11px] font-bold text-caramel uppercase tracking-widest pl-1">Odoo Database Name</label>
                        <div className="relative group">
                          <Database className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-caramel group-focus-within:text-cocoa-900 transition-colors" />
                          <input
                            type="text"
                            value={dbName}
                            onChange={(e) => setDbName(e.target.value)}
                            placeholder="Masukkan nama database Odoo"
                            className="w-full bg-caramel/5 border border-caramel/20 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-caramel/20 outline-none transition-all"
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-cocoa-900 text-white rounded-2xl py-4 font-bold text-sm shadow-xl shadow-cocoa-900/20 hover:bg-caramel hover:shadow-caramel/20 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    {isSignUp ? 'Create Account' : 'Sign In to Dashboard'}
                    {isSignUp ? <UserPlus className="w-4 h-4" /> : <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </>
                )}
              </button>

              <div className="text-center">
                <button 
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setError('');
                  }}
                  className="text-xs font-bold text-cocoa-500 hover:text-caramel transition-colors uppercase tracking-widest"
                >
                  {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
                </button>
              </div>
            </form>
          </div>

          <div className="bg-cocoa-900 p-6 text-center">
            <p className="text-[10px] text-cocoa-500 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
              <CheckCircle2 className="w-3 h-3 text-green-500" />
              Enterprise Secure Login
            </p>
          </div>
        </div>
        
        <p className="text-center mt-8 text-xs font-bold text-cocoa-500 uppercase tracking-widest">
          © 2026 PT. Velo Cocoa Manufacturing Group
        </p>
      </motion.div>
    </div>
  );
}
