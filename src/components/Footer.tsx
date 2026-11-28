import { BOUTIQUE_INFO, MAISON_ASSETS } from '../data/maisonData';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060608]/85 py-12 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/[0.07] items-start">
          {/* Official Emblem & Formal Name */}
          <div className="md:col-span-5">
            <img
              src={MAISON_ASSETS.logo}
              alt="مجوهرات أيمن رزق — Ayman Rizq Jewelry"
              referrerPolicy="no-referrer"
              className="h-20 sm:h-24 w-auto object-contain mix-blend-screen select-none"
            />
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-[#A6A095]">
              {BOUTIQUE_INFO.formalName} — مسيرة عريقة في صياغة الذهب الأبيض
              والفل والأحجار الكريمة الطبيعية والساعات الفاخرة منذ عام{' '}
              <span className="tabular-nums">{BOUTIQUE_INFO.foundedYear}</span>م.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs text-[#C8A86B]">أقسام الدار</p>
            <ul className="space-y-1 text-sm text-[#A6A095]">
              <li>
                <a
                  href="#collections"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#F4F1EA]"
                >
                  المجموعات والأحجار الكريمة
                </a>
              </li>
              <li>
                <a
                  href="#heritage"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#F4F1EA]"
                >
                  إرث الدار منذ 1980
                </a>
              </li>
              <li>
                <a
                  href="#craftsmanship"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#F4F1EA]"
                >
                  الساعات الفاخرة والحرفية
                </a>
              </li>
              <li>
                <a
                  href="#boutique"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#F4F1EA]"
                >
                  معرض رد سي مول بجدة
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Social */}
          <div className="md:col-span-4 space-y-2.5 text-sm text-[#A6A095]">
            <p className="text-xs text-[#C8A86B]">المعرض الرئيسي</p>
            <p className="text-[#F4F1EA]">
              {BOUTIQUE_INFO.mall}، {BOUTIQUE_INFO.city}
            </p>
            <p className="font-light">{BOUTIQUE_INFO.floorAndGate}</p>
            <p className="font-light tabular-nums leading-relaxed">
              السبت – الخميس: 10:00 ص – 11:00 م · الجمعة: 5:00 م – 11:00 م
            </p>
            <div className="pt-1">
              <a
                href={BOUTIQUE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center text-xs text-[#C8A86B] transition-colors hover:text-[#E2C68D]"
              >
                {BOUTIQUE_INFO.instagramLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 sm:pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs text-[#7E786E]">
          <p className="tabular-nums">
            © 1980 – {new Date().getFullYear()} {BOUTIQUE_INFO.name} (مؤسسة أيمن
            رزق). جميع الحقوق محفوظة.
          </p>
          <p>{BOUTIQUE_INFO.englishName} · Jeddah</p>
        </div>
      </div>
    </footer>
  );
}
