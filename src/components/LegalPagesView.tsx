import React from 'react';
import { ArrowLeft, ShieldCheck, FileText, RotateCcw, Info, Mail, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TOTAL_VERIFIED_QUOTES } from '../data/quotes';

type LegalViewKey = 'about' | 'terms' | 'privacy' | 'refund';

const toBnCount = (n: number): string =>
  String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)] || d);

export const LegalPagesView: React.FC<{ page: LegalViewKey }> = ({ page }) => {
  const { setCurrentView, setIsContactModalOpen } = useApp();

  const tabs: Array<{ id: LegalViewKey; label: string; icon: React.ReactNode }> = [
    { id: 'about', label: 'আমাদের সম্পর্কে', icon: <Info className="w-3.5 h-3.5" /> },
    { id: 'terms', label: 'শর্তাবলী', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'privacy', label: 'গোপনীয়তা নীতি', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'refund', label: 'রিফান্ড নীতি', icon: <RotateCcw className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0b0b0e] text-[#f5f3ee] font-bengali">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0b0e]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            onClick={() => setCurrentView('landing')}
            className="inline-flex items-center gap-2 text-sm text-[#b6b0a6] hover:text-[#d4af37] transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>হোমপেজে ফিরুন</span>
          </button>

          <button
            onClick={() => setCurrentView('landing')}
            className="flex items-center gap-2.5"
          >
            <div className="w-8 h-8 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
            </div>
            <span className="font-bold tracking-wide text-sm text-[#f5f3ee]">WAZ MEDIA</span>
          </button>

          <button
            onClick={() => setIsContactModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/35 text-[#f2d77d] hover:bg-[#d4af37]/25 text-xs font-semibold transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>সাপোর্ট</span>
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Legal Navigation Pills */}
        <nav className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-white/10" aria-label="আইনি ও তথ্য পাতা">
          {tabs.map((tab) => {
            const active = page === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border ${
                  active
                    ? 'bg-[#d4af37]/15 text-[#f2d77d] border-[#d4af37]/40'
                    : 'bg-[#141419] text-[#b6b0a6] border-white/10 hover:text-white hover:border-white/20'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Content Card */}
        <article className="bg-[#141419] border border-white/10 rounded-2xl p-6 sm:p-10 space-y-6 leading-relaxed">
          {page === 'about' && (
            <>
              <div className="space-y-2 border-b border-white/10 pb-5">
                <span className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider">আমাদের সম্পর্কে</span>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f3ee]">
                  WAZ MEDIA — বিশুদ্ধ ইসলামিক কনটেন্ট ও পোস্টার স্টুডিও
                </h1>
                <p className="text-sm text-[#b6b0a6]">
                  দাওয়াহ ও ইসলামিক সোশ্যাল মিডিয়া পেজ পরিচালনাকারীদের জন্য নির্ভরযোগ্য বাংলা ডিজাইন প্ল্যাটফর্ম।
                </p>
              </div>

              <section className="space-y-3 text-sm sm:text-base text-[#d8d3ca]">
                <p>
                  WAZ MEDIA তৈরি করা হয়েছে যেন ইসলামিক পেজ অ্যাডমিন, মাদ্রাসা, দাওয়াহ কর্মী এবং সাধারণ মুসলিম ব্যবহারকারীরা যাচাইকৃত কুরআনের আয়াত, সহীহ হাদিস ও দোয়া থেকে সহজেই পরিচ্ছন্ন পোস্টার ও ক্যাপশন তৈরি করতে পারেন।
                </p>
                <p>
                  আমাদের লাইব্রেরিতে বর্তমানে {toBnCount(TOTAL_VERIFIED_QUOTES)}+ যাচাইকৃত কুরআন, সহীহ বুখারী, সহীহ মুসলিম, জামে আত-তিরমিযী ও হিজনুল মুসলিমের বাণী সংরক্ষিত আছে—পাশাপাশি রয়েছে ১১৪টি সূরা অন্বেষণ, হাদিস এক্সপ্লোরার, হাতে তৈরি কাগজ (Textured Paper) পোস্টার মোড, রেট্রো মোবাইল স্ক্রিন মোড এবং ৭ দিন ও ৩০ দিনের রমজান কনটেন্ট প্ল্যানার।
                </p>
              </section>

              <section className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#0e0e12] border border-white/10 space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d] text-sm">যাচাইকৃত সূত্র ও শুদ্ধ আরবি</h2>
                  <p className="text-xs text-[#b6b0a6]">
                    কুরআন ও হাদিসের মূল টেক্সট কোনোভাবেই কেটে ফেলা হয় না এবং প্রতিটি বাণীতে সূরা বা হাদিস গ্রন্থের সুনির্দিষ্ট সূত্র যুক্ত থাকে।
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#0e0e12] border border-white/10 space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d] text-sm">স্বচ্ছ প্যাকেজ ও ম্যানুয়াল ভেরিফিকেশন</h2>
                  <p className="text-xs text-[#b6b0a6]">
                    বিনামূল্যে ফ্রি প্যাকেজের পাশাপাশি প্রো ক্রিয়েটর (৳১৯৯/মাস বা ৳১,৯৯০/বছর) এবং এন্টারপ্রাইজ (৳৪৯৯/মাস) প্যাকেজ রয়েছে যা বিকাশ TrxID যাচাইয়ের পর সক্রিয় হয়।
                  </p>
                </div>
              </section>
            </>
          )}

          {page === 'terms' && (
            <>
              <div className="space-y-2 border-b border-white/10 pb-5">
                <span className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider">ব্যবহারের শর্তাবলী</span>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f3ee]">পরিষেবার শর্তাবলী (Terms of Service)</h1>
                <p className="text-sm text-[#b6b0a6]">WAZ MEDIA প্ল্যাটফর্ম ব্যবহারের সাধারণ নিয়মাবলী</p>
              </div>

              <div className="space-y-5 text-sm text-[#d8d3ca]">
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">১. অ্যাকাউন্ট ও অনুমোদন</h2>
                  <p className="text-[#b6b0a6]">
                    পোস্টার এক্সপোর্ট ও ক্লাউড সেভিং ফিচার ব্যবহারের জন্য বৈধ ইমেইল দিয়ে সাইন-ইন এবং অ্যাডমিন অনুমোদন বা সক্রিয় সাবস্ক্রিপশন প্রয়োজন। পাবলিক ডেমো ও লাইব্রেরি ব্রাউজিং সবার জন্য উন্মুক্ত।
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">২. ইসলামিক কনটেন্টের পবিত্রতা রক্ষা</h2>
                  <p className="text-[#b6b0a6]">
                    ব্যবহারকারীরা কুরআনের আয়াত ও হাদিসের অর্থ বিকৃত করে বা বিভ্রান্তিকর প্রসঙ্গে পোস্টার তৈরি করতে পারবেন না। সূত্র ও রেফারেন্স যথাযথভাবে বজায় রাখা আবশ্যক।
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">৩. পেমেন্ট ও প্ল্যান ব্যবহার</h2>
                  <p className="text-[#b6b0a6]">
                    প্রো (৳১৯৯/মাস বা ৳১,৯৯০/বছর) ও এন্টারপ্রাইজ (৳৪৯৯/মাস) প্ল্যান কেবল অনুমোদিত ব্যক্তিগত বা নিজস্ব পেজের কনটেন্ট নির্মাণের জন্য প্রযোজ্য। ভুয়া বা ডুপ্লিকেট বিকাশ TrxID জমা দিলে অ্যাকাউন্ট স্থগিত হতে পারে।
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">৪. সেবার পরিবর্তন ও মেয়াদ</h2>
                  <p className="text-[#b6b0a6]">
                    প্ল্যানের মেয়াদ শেষ হলে অ্যাকাউন্ট স্বয়ংক্রিয়ভাবে ফ্রি টায়ারে ফিরে আসবে, তবে সংরক্ষিত ডিজাইন ও ব্র্যান্ড সেটিংস নিরাপদ থাকবে।
                  </p>
                </section>
              </div>
            </>
          )}

          {page === 'privacy' && (
            <>
              <div className="space-y-2 border-b border-white/10 pb-5">
                <span className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider">গোপনীয়তা সুরক্ষা</span>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f3ee]">গোপনীয়তা নীতি (Privacy Policy)</h1>
                <p className="text-sm text-[#b6b0a6]">আপনার ব্যক্তিগত তথ্য, ডিজাইন ও পেমেন্ট তথ্যের নিরাপত্তা</p>
              </div>

              <div className="space-y-5 text-sm text-[#d8d3ca]">
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">১. আমরা কী তথ্য সংগ্রহ করি</h2>
                  <p className="text-[#b6b0a6]">
                    অ্যাকাউন্ট লগইনের জন্য আপনার নাম ও ইমেইল, ব্র্যান্ডিং সেটিংস (লোগো, পেজের নাম ও হ্যান্ডেল), সংরক্ষিত পোস্টার ডিজাইন এবং ম্যানুয়াল বিকাশ আপগ্রেডের ক্ষেত্রে প্রেরকের মোবাইল নম্বর ও TrxID সংগ্রহ করা হয়।
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">২. তথ্যের ব্যবহার ও সুরক্ষা</h2>
                  <p className="text-[#b6b0a6]">
                    আপনার ডিজাইন ও ব্র্যান্ডিং তথ্য Firebase ক্লাউডে কেবল আপনার নিজস্ব অ্যাকাউন্টের অধীনে সংরক্ষিত থাকে। অন্য কোনো ব্যবহারকারী বা তৃতীয় পক্ষের কাছে আপনার ব্যক্তিগত তথ্য বিক্রি বা শেয়ার করা হয় না।
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">৩. পেমেন্ট স্ক্রিনশট ও ভেরিফিকেশন</h2>
                  <p className="text-[#b6b0a6]">
                    আপগ্রেড অনুরোধে দেওয়া বিকাশ প্রেরক নম্বর, TrxID এবং ঐচ্ছিক স্ক্রিনশট শুধুমাত্র পেমেন্ট যাচাই ও ডুপ্লিকেট লেনদেন প্রতিরোধের কাজে সুপার এডমিন দ্বারা ব্যবহৃত হয়।
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">৪. তথ্য সংশোধন বা মুছে ফেলা</h2>
                  <p className="text-[#b6b0a6]">
                    আপনি যেকোনো সময় আপনার সংরক্ষিত ডিজাইন ও প্রিসেট ড্যাশবোর্ড থেকে মুছে ফেলতে পারেন অথবা সাপোর্ট ফর্মের মাধ্যমে অ্যাকাউন্ট-সংক্রান্ত সহায়তা চাইতে পারেন।
                  </p>
                </section>
              </div>
            </>
          )}

          {page === 'refund' && (
            <>
              <div className="space-y-2 border-b border-white/10 pb-5">
                <span className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider">পেমেন্ট ও রিফান্ড</span>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f3ee]">রিফান্ড নীতি (Refund Policy)</h1>
                <p className="text-sm text-[#b6b0a6]">ম্যানুয়াল বিকাশ পেমেন্ট যাচাই ও অর্থ ফেরত সংক্রান্ত নীতিমালা</p>
              </div>

              <div className="space-y-5 text-sm text-[#d8d3ca]">
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">১. পেমেন্ট অনুমোদনের আগে বাতিল ও রিফান্ড</h2>
                  <p className="text-[#b6b0a6]">
                    ভুলবশত অতিরিক্ত টাকা পাঠিয়ে থাকলে বা অনুরোধ অনুমোদিত হওয়ার আগেই বাতিল করতে চাইলে পেমেন্টের ৪৮ ঘণ্টার মধ্যে সাপোর্ট ফর্মে TrxID ও প্রেরক নম্বরসহ যোগাযোগ করলে যাচাই সাপেক্ষে রিফান্ড বা অ্যাডজাস্টমেন্ট করা হবে।
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">২. কারিগরি ত্রুটি বা ডাবল পেমেন্ট</h2>
                  <p className="text-[#b6b0a6]">
                    একই প্ল্যানের জন্য দুবার অর্থ প্রদান হয়ে থাকলে অতিরিক্ত অর্থ সম্পূর্ণ ফেরত দেওয়া হবে অথবা আপনার সম্মতিতে সাবস্ক্রিপশনের মেয়াদ বাড়িয়ে দেওয়া হবে।
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-semibold text-[#f2d77d]">৩. সক্রিয় প্ল্যান ব্যবহারের পর</h2>
                  <p className="text-[#b6b0a6]">
                    পেমেন্ট যাচাই হয়ে প্রো (৳১৯৯/মাস বা ৳১,৯৯০/বছর) বা এন্টারপ্রাইজ (৳৪৯৯/মাস) প্ল্যান সক্রিয় হয়ে গেলে এবং ডিজিটাল এক্সপোর্ট সুবিধা ব্যবহৃত হলে সাধারণত আংশিক রিফান্ড প্রযোজ্য নয়; তবে প্ল্যাটফর্মজনিত দীর্ঘস্থায়ী সমস্যা থাকলে সাপোর্ট টিম সমাধান বা রিফান্ড বিবেচনা করবে।
                  </p>
                </section>
              </div>
            </>
          )}

          {/* Support Footer Callout */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#b6b0a6]">
              কোনো প্রশ্ন বা পেমেন্ট যাচাই সংক্রান্ত সহায়তার প্রয়োজন হলে আমাদের সাপোর্ট ফর্মের মাধ্যমে বার্তা পাঠান।
            </p>
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b59028] text-black font-bold text-xs sm:text-sm hover:opacity-95 transition-opacity shrink-0"
            >
              <Mail className="w-4 h-4" />
              <span>সাপোর্টে যোগাযোগ করুন</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
