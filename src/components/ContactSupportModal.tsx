import React, { useState, useEffect } from 'react';
import { X, Send, Mail, CheckCircle2, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ContactSupportModal: React.FC = () => {
  const { isContactModalOpen, setIsContactModalOpen, currentUser, userProfile, showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (isContactModalOpen) {
      setError(null);
      setSent(false);
      if (!name && (userProfile?.displayName || currentUser?.displayName)) {
        setName(userProfile?.displayName || currentUser?.displayName || '');
      }
      if (!email && currentUser?.email) {
        setEmail(currentUser.email);
      }
    }
  }, [isContactModalOpen, currentUser?.email, currentUser?.displayName, userProfile?.displayName]);

  if (!isContactModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'বার্তা পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।');
      } else {
        setSent(true);
        setSubject('');
        setMessage('');
        showToast('আপনার সাপোর্ট বার্তা পাঠানো হয়েছে');
      }
    } catch {
      setError('সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-support-title"
    >
      <div className="w-full max-w-md bg-[#141419] border border-[#d4af37]/30 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-[#101014]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center text-[#d4af37]">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <h2 id="contact-support-title" className="text-sm sm:text-base font-bold text-[#f5f3ee]">
                সাপোর্ট ও যোগাযোগ
              </h2>
              <p className="text-[11px] text-[#807a72]">পেমেন্ট, অনুমোদন বা কারিগরি সহায়তা</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsContactModalOpen(false)}
            className="p-1.5 rounded-lg text-[#807a72] hover:text-white hover:bg-white/5 transition-colors"
            aria-label="বন্ধ করুন"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          {sent ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-base font-bold text-[#f5f3ee]">বার্তা সফলভাবে পাঠানো হয়েছে!</h3>
              <p className="text-xs text-[#b6b0a6] leading-relaxed">
                আমাদের সাপোর্ট টিম আপনার বার্তাটি পর্যালোচনা করে শীঘ্রই আপনার দেওয়া ইমেইলে উত্তর দেবে।
              </p>
              <button
                type="button"
                onClick={() => setIsContactModalOpen(false)}
                className="mt-2 px-5 py-2.5 rounded-xl bg-[#d4af37] text-black font-bold text-xs hover:bg-[#e5c24f] transition-colors"
              >
                ঠিক আছে
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#b6b0a6] mb-1">আপনার নাম</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="আপনার পূর্ণ নাম লিখুন"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0e0e12] border border-white/10 focus:border-[#d4af37]/50 text-sm text-[#f5f3ee] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#b6b0a6] mb-1">যোগাযোগের ইমেইল</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0e0e12] border border-white/10 focus:border-[#d4af37]/50 text-sm text-[#f5f3ee] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#b6b0a6] mb-1">বিষয়</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="যেমন: পেমেন্ট যাচাই / অ্যাকাউন্ট অনুমোদন"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0e0e12] border border-white/10 focus:border-[#d4af37]/50 text-sm text-[#f5f3ee] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#b6b0a6] mb-1">বিস্তারিত বার্তা</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="আপনার প্রশ্ন বা সমস্যার বিবরণ (বিকাশ TrxID থাকলে উল্লেখ করুন)..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0e0e12] border border-white/10 focus:border-[#d4af37]/50 text-sm text-[#f5f3ee] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b59028] text-black font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-60 transition-opacity"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>{submitting ? 'পাঠানো হচ্ছে...' : 'বার্তা পাঠান'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
