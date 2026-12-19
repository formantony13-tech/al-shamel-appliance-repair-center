import React from 'react';
import { MessageSquare, ClipboardCheck, ShieldCheck } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: '1',
      icon: MessageSquare,
      title: 'ابعت العطل أو صورة الجهاز',
      desc: 'اتصل أو راسلنا واتساب أو احجز من الموقع، ووضّح نوع الجهاز والمشكلة باختصار.',
      accent: 'bg-emerald-50 text-emerald-700',
    },
    {
      num: '2',
      icon: ClipboardCheck,
      title: 'فحص وتكلفة واضحة قبل البدء',
      desc: 'بنحدد السبب ونشرح لك الحل وسعر القطعة والمصنعية. مفيش أي شغل يتم من غير موافقتك.',
      accent: 'bg-amber-50 text-[#b45309]',
    },
    {
      num: '3',
      icon: ShieldCheck,
      title: 'إصلاح وتجربة وضمان مكتوب',
      desc: 'بنجرّب الجهاز قدامك بعد الإصلاح، وبتستلم تفاصيل الضمان حسب نوع الشغل والقطعة.',
      accent: 'bg-sky-50 text-[#123b4a]',
    },
  ];

  return (
    <section id="how-it-works" className="py-10 sm:py-12 bg-[#f5f8fa] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#123b4a]/8 text-[#123b4a] text-xs font-black mb-2">
            خطوات واضحة بدون مفاجآت
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#123b4a]">
            إزاي بتتم الصيانة معانا؟
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {steps.map(({ num, icon: Icon, title, desc, accent }) => (
            <div
              key={num}
              className="relative rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-shadow text-right"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${accent}`}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-2xl font-black text-slate-200 font-mono" aria-hidden="true">
                  0{num}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-black text-[#123b4a] mb-1.5">{title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center">
          <p className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-full px-4 py-2">
            <span className="text-emerald-700">✓ الكشف مجاني عند إتمام الصيانة</span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span>الزيارات يوميًا 8 ص – 11 م</span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span>تغطية داخل محافظة البحيرة</span>
          </p>
        </div>
      </div>
    </section>
  );
};
