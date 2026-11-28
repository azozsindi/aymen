import { ArrowDownLeft } from 'lucide-react';
import { BOUTIQUE_INFO, MAISON_ASSETS } from '../data/maisonData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreCollections: () => void;
  onVisitBoutique: () => void;
}

export function Hero({ onExploreCollections, onVisitBoutique }: HeroProps) {
  return (
    <section id="top" className="relative bg-transparent">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Editorial Maison Column (RTL Right Side) */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1 lg:py-6">
            <div>
              {/* Official Maison Emblem */}
              <div className="mb-6 sm:mb-8 flex items-center">
                <img
                  src={MAISON_ASSETS.logo}
                  alt="شعار مجوهرات أيمن رزق — Ayman Rizq Jewelry"
                  referrerPolicy="no-referrer"
                  className="h-24 sm:h-32 w-auto object-contain mix-blend-screen select-none"
                />
              </div>

              {/* Unboxed Editorial Metadata */}
              <div className="mb-4 sm:mb-5 flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#A6A095]">
                <span>مؤسسة أيمن رزق</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">منذ عام {BOUTIQUE_INFO.foundedYear}م</span>
                <span aria-hidden="true">·</span>
                <span>{BOUTIQUE_INFO.city}</span>
              </div>

              <h1 className="font-display text-[clamp(1.65rem,4.5vw,2.75rem)] font-normal leading-[1.52] text-[#F4F1EA] [text-wrap:balance]">
                صياغةٌ تُورَّث، وحضورٌ يليق بالأحجار الكريمة الطبيعية
              </h1>

              <p className="mt-5 sm:mt-6 max-w-[50ch] text-[15px] sm:text-base font-light leading-[1.85] text-[#B8B2A7]">
                دارٌ جُدّاوية عريقة تمتد مسيرتها منذ عام 1980م في عالم الذهب الأبيض
                والفل، الساعات الفاخرة، وصياغة الأطقم المرصعة بالسفاير والزمرد
                والروبي المدمجة مع الماس الفاخر.
              </p>
            </div>

            {/* Single Dominant Primary Action + Quiet Secondary Link */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-6">
              <button
                type="button"
                onClick={onExploreCollections}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center bg-[#C8A86B] px-7 py-3 text-sm font-medium text-[#09090B] transition-colors duration-150 hover:bg-[#D7B97E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                استعراض المجموعات
              </button>

              <button
                type="button"
                onClick={onVisitBoutique}
                className="group inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center sm:justify-start gap-2 border border-white/[0.12] sm:border-0 px-4 sm:px-0 text-sm text-[#D6D0C4] transition-colors duration-150 hover:text-[#C8A86B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:underline"
              >
                <span>زيارة المعرض — رد سي مول</span>
                <ArrowDownLeft
                  className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Focal Campaign Photography (RTL Left Side) */}
          <div className="lg:col-span-7 relative overflow-hidden bg-[#111114] border border-white/[0.07]">
            <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[540px] w-full relative">
              <ResilientImage
                src={MAISON_ASSETS.heroCampaign}
                alt="عقد فاخر من الذهب الأبيض مرصع بالسفاير الأزرق الطبيعي والماس — مجوهرات أيمن رزق"
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
              {/* Measured Scrim for Subtle Caption Legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/15 to-transparent"
              />
              <div className="absolute bottom-3.5 inset-x-4 sm:bottom-5 sm:inset-x-6 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#E4DFD5]">
                <span>مجموعة السفاير الملكي والماس · ذهب أبيض عيار 18</span>
                <span className="text-[#C8A86B] tabular-nums">جدة · 1980</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Facts Strip (2x2 on Mobile) */}
        <div className="mt-10 sm:mt-12 lg:mt-16 border-t border-white/[0.08] pt-7 sm:pt-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 sm:gap-8">
            <div className="space-y-1">
              <p className="text-[11px] sm:text-xs text-[#A6A095]">تأسيس الدار</p>
              <p className="font-display text-xl sm:text-2xl text-[#F4F1EA] tabular-nums">
                منذ 1980م
              </p>
              <p className="text-[11px] sm:text-xs leading-relaxed text-[#8D877D]">
                أكثر من أربعة عقود في الذهب والمجوهرات
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-[11px] sm:text-xs text-[#A6A095]">التخصص الأصيل</p>
              <p className="font-display text-xl sm:text-2xl text-[#F4F1EA]">
                الأحجار الكريمة والذهب
              </p>
              <p className="text-[11px] sm:text-xs leading-relaxed text-[#8D877D]">
                سفاير · زمرد · روبي · ذهب أبيض وفل
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-[11px] sm:text-xs text-[#A6A095]">موقع المعرض</p>
              <p className="font-display text-xl sm:text-2xl text-[#F4F1EA]">
                رد سي مول، جدة
              </p>
              <p className="text-[11px] sm:text-xs leading-relaxed text-[#8D877D]">
                الطابق الأرضي — بجوار بوابة 5
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-[11px] sm:text-xs text-[#A6A095]">أوقات الاستقبال</p>
              <p className="font-display text-xl sm:text-2xl text-[#F4F1EA] tabular-nums">
                10:00 ص – 11:00 م
              </p>
              <p className="text-[11px] sm:text-xs leading-relaxed text-[#8D877D] tabular-nums">
                طوال الأسبوع · الجمعة 5:00 م – 11:00 م
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
