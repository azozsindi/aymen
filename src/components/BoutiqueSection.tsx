import { Check, Copy, ExternalLink } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BOUTIQUE_INFO } from '../data/maisonData';

function getJeddahBoutiqueNotice(): string {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Riyadh',
      weekday: 'short',
      hour: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Sat';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');

    const isFriday = weekday === 'Fri';
    const openHour = isFriday ? 17 : 10;
    const closeHour = 23;

    if (hour >= openHour && hour < closeHour) {
      return 'المعرض مفتوح لاستقبالكم الآن حتى الساعة 11:00 مساءً بتوقيت جدة';
    }

    return isFriday
      ? 'يفتح المعرض يوم الجمعة من الساعة 5:00 عصراً حتى 11:00 مساءً بتوقيت جدة'
      : 'يستقبلكم المعرض من الساعة 10:00 صباحاً حتى 11:00 مساءً بتوقيت جدة';
  } catch {
    return 'يستقبلكم المعرض يومياً 10:00 صباحاً – 11:00 مساءً (الجمعة 5:00 عصراً – 11:00 مساءً)';
  }
}

export function BoutiqueSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const jeddahNotice = useMemo(() => getJeddahBoutiqueNotice(), []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BOUTIQUE_INFO.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    }
  };

  return (
    <section
      id="boutique"
      className="border-t border-white/[0.08] bg-[#0D0D11]/55 py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Salon Location & Official Social Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-wide text-[#C8A86B]">
                03. المعرض ومعلومات الزيارة
              </p>
              <h2 className="mt-2.5 sm:mt-3 font-display text-[clamp(1.75rem,6vw,2.75rem)] font-normal leading-tight text-[#F4F1EA] [text-wrap:balance]">
                تشرّفنا زيارتكم في رد سي مول بجدة
              </h2>
              <p className="mt-4 max-w-[54ch] text-sm sm:text-[15px] font-light leading-[1.85] text-[#B8B2A7]">
                يسعد فريق {BOUTIQUE_INFO.name} باستقبالكم مباشرة في صالة العرض
                لاكتشاف تشكيلات الذهب الأبيض والفل، والأطقم المرصعة بالأحجار
                الكريمة الطبيعية والماس، والساعات الفاخرة.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <div className="py-5">
                <p className="text-xs text-[#A6A095]">عنوان المعرض</p>
                <p className="mt-1.5 font-display text-2xl text-[#F4F1EA]">
                  {BOUTIQUE_INFO.mall} — {BOUTIQUE_INFO.city}
                </p>
                <p className="mt-1 text-sm font-light text-[#D6D0C4]">
                  {BOUTIQUE_INFO.floorAndGate}
                </p>
              </div>

              <div className="py-5">
                <p className="text-xs text-[#A6A095]">التواصل الاجتماعي</p>
                <p className="mt-1.5 text-sm font-light text-[#D6D0C4]">
                  يمكنكم الاطلاع على أحدث التصاميم والمجموعات عبر الحساب الرسمي
                  للدار
                </p>
                <a
                  href={BOUTIQUE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm text-[#C8A86B] transition-colors hover:text-[#E2C68D] focus-visible:outline-none focus-visible:underline"
                >
                  <span>{BOUTIQUE_INFO.instagramLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 border border-white/[0.15] px-5 py-2.5 text-xs font-medium text-[#F4F1EA] transition-colors duration-150 hover:border-[#C8A86B] hover:text-[#C8A86B] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A86B]"
              >
                {copiedAddress ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#C8A86B]"
                      aria-hidden="true"
                    />
                    <span>تم نسخ عنوان المعرض</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>نسخ تفاصيل الموقع</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Opening Hours & Salon Details Panel */}
          <div className="lg:col-span-6 flex flex-col justify-between border border-white/[0.08] bg-[#111114] p-5 sm:p-8 lg:p-10">
            <div>
              <p className="text-xs tracking-wide text-[#C8A86B]">
                أوقات العمل والاستقبال
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-normal text-[#F4F1EA]">
                مواعيد صالة العرض
              </h3>
              <p className="mt-2 text-sm font-light text-[#A6A095]">
                نرحب بكم طوال أيام الأسبوع في معرض رد سي مول — جدة.
              </p>

              <dl className="mt-7 sm:mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {BOUTIQUE_INFO.hours.map((entry) => (
                  <div
                    key={entry.days}
                    className="py-4 sm:py-5 flex flex-wrap items-center justify-between gap-2 sm:gap-3"
                  >
                    <dt className="text-sm text-[#D6D0C4]">{entry.days}</dt>
                    <dd className="text-sm sm:text-base text-[#F4F1EA] tabular-nums">
                      {entry.time}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-[#C8A86B]">
                {jeddahNotice}
              </p>
            </div>

            <div className="mt-8 sm:mt-10 border-t border-white/[0.08] pt-6 grid grid-cols-2 gap-4 sm:gap-6 text-xs">
              <div>
                <p className="text-[#A6A095]">أقرب مدخل</p>
                <p className="mt-1.5 text-sm text-[#F4F1EA]">
                  بوابة 5 — الطابق الأرضي
                </p>
              </div>
              <div>
                <p className="text-[#A6A095]">مسيرة الدار</p>
                <p className="mt-1.5 text-sm text-[#F4F1EA] tabular-nums">
                  مؤسسة أيمن رزق منذ 1980م
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
