import React, { useState, useEffect } from 'react';
import { 
  X, 
  Phone,
  PhoneCall, 
  MessageCircle, 
  Mail, 
  MapPin, 
  Calendar, 
  User, 
  History, 
  FileText,
  ExternalLink,
  ChevronRight,
  Send,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Deal } from '../types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { logOdooEmail } from '../hooks/useOdoo';

interface CustomerDetailModalProps {
  deal: Deal;
  onClose: () => void;
  onCall: () => void;
}

export default function CustomerDetailModal({ deal, onClose, onCall }: CustomerDetailModalProps) {
  const [history, setHistory] = useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [isEmailOpen, setIsEmailOpen] = useState(false);
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [sendingEmail, setSendingEmail] = useState(false);

  const fetchHistory = async () => {
    try {
        const response = await fetch(`/api/crm/leads/${deal.id}/history`);
        const data = await response.json();
        if (Array.isArray(data)) {
          setHistory(data.map((msg: any) => {
            let cleanBody = msg.body ? msg.body.replace(/(<([^>]+)>)/gi, "").trim() : '';
            let durationStr = '';
            
            // Extract duration if exists
            const durMatch = cleanBody.match(/\[Duration: (.*?)\]/);
            if (durMatch) {
               durationStr = durMatch[1];
               cleanBody = cleanBody.replace(durMatch[0], '').trim();
            }

            let type = 'Note';
            if (msg.message_type === 'email') type = 'Email';
            else if (msg.subject === 'Call Logged' || durMatch || cleanBody.toLowerCase().includes('call')) type = 'Call';

            return {
              date: msg.date,
              type,
              note: cleanBody || 'System Log',
              duration: durationStr
            };
          }));
        }
      } catch (err) {
        console.error('Failed to fetch history', err);
      } finally {
        setLoadingHistory(false);
      }
  };

  useEffect(() => {
    if (deal.id.toString().startsWith('d')) {
      setHistory(deal.history);
      setLoadingHistory(false);
    } else {
      fetchHistory();
    }
  }, [deal.id, deal.history]);

  const handleSendEmail = async () => {
    if (!emailSubject || !emailBody) return alert('Mohon lengkapi subjek dan isi email.');
    setSendingEmail(true);
    try {
      await logOdooEmail(deal.id.toString(), emailSubject, emailBody);
      setIsEmailOpen(false);
      setEmailSubject('');
      setEmailBody('');
      setLoadingHistory(true);
      await fetchHistory(); // Segera refresh history agar email yang baru terkirim muncul!
    } catch (err) {
      console.error(err);
      alert('Gagal mengirim email.');
    } finally {
      setSendingEmail(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-cocoa-900/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-5xl bg-cream-50 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row max-h-[90vh]"
      >
        {/* Left Section: Info Panel */}
        <div className="lg:w-[40%] bg-white p-8 lg:p-12 border-r border-cocoa-100 overflow-y-auto">
          <div className="flex justify-between items-start mb-8">
            <div className="w-20 h-20 rounded-[2rem] bg-cocoa-900 text-white flex items-center justify-center text-3xl font-serif font-bold shadow-xl shadow-cocoa-900/20">
              {deal.companyName[0]}
            </div>
            <button onClick={onClose} className="p-2 hover:bg-cocoa-50 rounded-xl transition-all lg:hidden">
              <X className="w-6 h-6 text-cocoa-400" />
            </button>
          </div>

          <h2 className="text-3xl font-bold text-cocoa-900 mb-2 leading-tight">{deal.companyName}</h2>
          <div className="flex items-center gap-2 mb-8">
            <span className="px-3 py-1 bg-caramel/10 text-caramel rounded-full text-[10px] font-bold uppercase tracking-widest border border-caramel/20">
              {deal.status}
            </span>
            <span className="text-xs text-cocoa-400 font-bold">• Stage: {deal.status}</span>
          </div>

          <div className="space-y-6">
            <div className="p-4 bg-cream-50 rounded-2xl border border-cocoa-100 flex items-center gap-4">
               <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center">
                 <User className="w-5 h-5 text-cocoa-900" />
               </div>
               <div>
                 <p className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest">Contact Person</p>
                 <p className="text-sm font-bold text-cocoa-800">{deal.contactPerson}</p>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-coco-50 rounded-2xl border border-cocoa-100">
                <p className="text-[10px] font-bold text-cocoa-400 uppercase mb-1">Deal Value</p>
                <p className="text-lg font-bold text-green-600">{deal.value}</p>
              </div>
              <div className="p-4 bg-coco-50 rounded-2xl border border-cocoa-100">
                <p className="text-[10px] font-bold text-cocoa-400 uppercase mb-1">Owner</p>
                <p className="text-sm font-bold text-cocoa-800">{deal.owner}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-extrabold text-cocoa-500 uppercase tracking-widest px-1">Contact Details</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-cocoa-800 font-medium group">
                  <div className="w-8 h-8 rounded-lg bg-cocoa-50 flex items-center justify-center text-cocoa-400 group-hover:text-caramel transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  {deal.phone}
                </div>
                <div className="flex items-center gap-3 text-sm text-cocoa-800 font-medium group">
                  <div className="w-8 h-8 rounded-lg bg-cocoa-50 flex items-center justify-center text-cocoa-400 group-hover:text-caramel transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  {deal.email}
                </div>
                <div className="flex items-center gap-3 text-sm text-cocoa-800 font-medium group">
                  <div className="w-8 h-8 rounded-lg bg-cocoa-50 flex items-center justify-center text-cocoa-400 group-hover:text-caramel transition-colors">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="truncate">{deal.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3">
            <button 
              onClick={onCall}
              className="w-full flex items-center justify-center gap-3 py-4 bg-caramel text-white rounded-2xl font-bold shadow-xl shadow-caramel/20 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Phone className="w-5 h-5 fill-current" />
              Call Agent Interface
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-3 bg-green-600 text-white rounded-2xl font-bold text-xs hover:bg-green-700 transition-all">
                <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp
              </button>
              <button onClick={() => setIsEmailOpen(true)} className="flex items-center justify-center gap-2 py-3 bg-white border border-cocoa-100 text-cocoa-800 rounded-2xl font-bold text-xs hover:bg-cream-50 transition-all">
                <Mail className="w-4 h-4" /> Send Email
              </button>
            </div>
          </div>
        </div>

        {/* Right Section: Timeline & Notes */}
        <div className="flex-1 p-8 lg:p-12 overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-cocoa-900 flex items-center gap-3">
              <History className="w-5 h-5 text-caramel" />
              Communication History
            </h3>
            <button className="text-xs font-bold text-caramel flex items-center gap-1">
              Add Log <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-0 before:w-px before:bg-cocoa-100">
            {loadingHistory ? (
              <div className="text-center py-10 text-cocoa-400 font-bold text-xs">Memuat history...</div>
            ) : history.length > 0 ? (
              history.map((h, i) => (
                <div key={i} className="relative pl-12">
                   <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-white border-4 border-cream-50 z-10 flex items-center justify-center">
                     {h.type === 'Call' ? <PhoneCall className="w-3 h-3 text-caramel" /> :
                      h.type === 'Email' ? <Mail className="w-3 h-3 text-blue-500" /> :
                      h.type === 'Meeting' ? <User className="w-3 h-3 text-green-500" /> :
                      <FileText className="w-3 h-3 text-cocoa-400" />}
                   </div>
                   <div className="bg-white p-6 rounded-3xl border border-cocoa-100 shadow-sm group hover:shadow-md transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-cocoa-400 uppercase tracking-widest">{h.date}</span>
                        <div className="flex items-center gap-2">
                          {h.duration && (
                            <span className="text-[10px] font-bold text-cocoa-500 uppercase tracking-widest flex items-center gap-1 bg-cocoa-50 px-2 py-0.5 rounded-full">
                              <History className="w-3 h-3" /> {h.duration}
                            </span>
                          )}
                          <span className={cn(
                            "text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full",
                            h.type === 'Email' ? "bg-blue-50 text-blue-600" :
                            h.type === 'Call' ? "bg-caramel/10 text-caramel" :
                            "bg-cocoa-50 text-cocoa-700"
                          )}>{h.type}</span>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-cocoa-800 break-words">{h.note}</p>
                   </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-cocoa-50 rounded-full flex items-center justify-center mx-auto mb-4 text-cocoa-200">
                  <FileText className="w-8 h-8" />
                </div>
                <p className="text-sm font-bold text-cocoa-400">No activity history yet</p>
                <p className="text-xs text-cocoa-300">Start by calling the client.</p>
              </div>
            )}
          </div>
        </div>

        <button onClick={onClose} className="absolute top-8 right-8 hidden lg:block p-3 bg-white/50 hover:bg-white rounded-2xl transition-all">
          <X className="w-6 h-6 text-cocoa-400" />
        </button>

        <AnimatePresence>
          {isEmailOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/90 backdrop-blur-md z-20 flex flex-col p-8 lg:p-12"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-cocoa-900">Send Email via Odoo</h3>
                  <p className="text-sm font-medium text-cocoa-500">To: {deal.email || 'No email provided'}</p>
                </div>
                <button onClick={() => setIsEmailOpen(false)} className="p-3 bg-cream-50 hover:bg-cocoa-100 rounded-xl transition-all">
                  <X className="w-5 h-5 text-cocoa-700" />
                </button>
              </div>

              <div className="space-y-4 flex-1">
                <div>
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Subject</label>
                  <input 
                    value={emailSubject}
                    onChange={e => setEmailSubject(e.target.value)}
                    placeholder="e.g. Penawaran Spesial Velo Cocoa"
                    className="w-full px-4 py-3 bg-white border border-cocoa-200 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none" 
                  />
                </div>
                <div className="flex-1 min-h-[200px] flex flex-col">
                  <label className="block text-xs font-bold text-cocoa-700 mb-1">Message</label>
                  <textarea 
                    value={emailBody}
                    onChange={e => setEmailBody(e.target.value)}
                    placeholder="Tulis pesan Anda di sini..."
                    className="flex-1 w-full px-4 py-3 bg-white border border-cocoa-200 rounded-xl text-sm focus:ring-2 focus:ring-caramel/20 outline-none resize-none" 
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button onClick={() => setIsEmailOpen(false)} className="px-6 py-3 font-bold text-cocoa-700 bg-cream-50 hover:bg-cocoa-100 rounded-xl transition-all">
                  Cancel
                </button>
                <button 
                  onClick={handleSendEmail} 
                  disabled={sendingEmail || !deal.email}
                  className="px-8 py-3 font-bold text-white bg-caramel hover:bg-cocoa-900 shadow-xl shadow-caramel/20 rounded-xl transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {sendingEmail ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Send Email
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
