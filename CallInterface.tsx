import React, { useState, useEffect } from 'react';
import { PhoneOff, Mic, MicOff, Phone, User, MessageSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Deal } from '../types';
import { cn } from '../lib/utils';

interface CallInterfaceProps {
  deal: Deal;
  onEnd: (notes: string, duration: number) => void;
  onClose: () => void;
}

export default function CallInterface({ deal, onEnd, onClose }: CallInterfaceProps) {
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'Connecting' | 'Connected' | 'Ended'>('Connecting');

  useEffect(() => {
    const connectTimer = setTimeout(() => setStatus('Connected'), 2000);
    
    let interval: NodeJS.Timeout;
    if (status === 'Connected') {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }

    return () => {
      clearTimeout(connectTimer);
      if (interval) clearInterval(interval);
    };
  }, [status]);

  const formatDuration = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    setStatus('Ended');
    setTimeout(() => {
      onEnd(notes, duration);
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-8 right-8 z-[100] w-96 bg-cocoa-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/10"
    >
      <div className="p-8 pb-4">
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-caramel flex items-center justify-center text-white text-xl font-bold">
              {deal.contactPerson[0]}
            </div>
            <div>
              <h4 className="text-white font-bold text-lg leading-tight">{deal.contactPerson}</h4>
              <p className="text-cocoa-500 text-xs font-bold uppercase tracking-widest">{deal.companyName}</p>
            </div>
          </div>
          <div className={cn(
            "px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest",
            status === 'Connecting' ? "bg-orange-500/20 text-orange-400" :
            status === 'Connected' ? "bg-green-500/20 text-green-400 animate-pulse" :
            "bg-red-500/20 text-red-400"
          )}>
            {status}
          </div>
        </div>

        <div className="text-center mb-8">
          <p className="text-4xl font-mono text-white tracking-widest font-bold">
            {formatDuration(duration)}
          </p>
          <p className="text-cocoa-500 text-[10px] uppercase tracking-widest font-bold mt-2">
            {deal.phone}
          </p>
        </div>

        <div className="flex justify-center gap-6 mb-8">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className={cn(
              "w-14 h-14 rounded-full flex items-center justify-center transition-all",
              isMuted ? "bg-red-500 text-white" : "bg-white/10 text-white hover:bg-white/20"
            )}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>
          
          <button 
            onClick={handleEndCall}
            className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/30 hover:scale-105 active:scale-95 transition-all"
          >
            <PhoneOff className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-cocoa-500 px-1">
            <MessageSquare className="w-3 h-3" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Call Notes</span>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Type meeting notes here..."
            className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-white text-xs outline-none focus:ring-2 focus:ring-caramel/20 h-24 transition-all"
          />
        </div>
      </div>
      
      <div className="p-4 bg-white/5 text-center">
        <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">
          Integrated with Odoo Call Service
        </p>
      </div>
    </motion.div>
  );
}
