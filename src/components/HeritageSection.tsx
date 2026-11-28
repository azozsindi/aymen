import { HERITAGE_PILLARS } from '../data/maisonData';

export function HeritageSection() {
  return (
    <section
      id="heritage"
      className="border-t border-white/[0.08] bg-transparent py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10">
        <div
          id="craftsmanship"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start"
        >
          {/* Editorial Story */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-wide text-[#C8A86B]">
              02. إرث الدار والحرفية منذ 1980م
            </p>

            <h2 className="mt-2.5 sm:mt-3 font-display text-[clamp(1.75rem,6vw,2.75rem)] font-normal leading-tight text-[#F4F1EA] [text-wrap:balance]">
              مسيرةٌ ممتدة في جدة لأكثر من أربعة عقود
            </h2>

            <p className="mt-4 sm:mt-5 max-w-[54ch] text-sm sm:text-[15px] font-light leading-[1.9] text-[#B8B2A7]">
              تأسست مؤسسة أيمن رزق (مجوهرات أيمن رزق) عام 1980م على قناعة واحدة
              لم تتبدل: أن المجوهرات الحقيقية تُختار لعمرٍ كامل لا لموسمٍ عابر.
              من صياغة الذهب الأبيض والفل، إلى انتقاء الأحجار الكريمة الطبيعية
              والساعات الفاخرة، تحافظ الدار على علاقة ثقة مباشرة مع عملائها في
              جدة والمملكة.
            </p>
          </div>

          {/* 3 Hairline-Separated Editorial Pillars */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {HERITAGE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-3">
                  <span className="text-xs text-[#C8A86B] tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="font-display text-xl font-normal text-[#F4F1EA]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-sm font-light leading-[1.8] text-[#A6A095]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
