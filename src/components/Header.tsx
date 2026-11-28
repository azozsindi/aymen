import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onVisitBoutique: () => void;
}

const NAV_LINKS = [
  { href: '#collections', label: 'المجموعات' },
  { href: '#heritage', label: 'إرث الدار' },
  { href: '#craftsmanship', label: 'الساعات والحرفية' },
  { href: '#boutique', label: 'المعرض' },
];

export function Header({ onVisitBoutique }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onVisitBoutique();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 sm:gap-8 px-5 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-normal tracking-wide text-[#F4F1EA] transition-colors duration-150 hover:text-[#C8A86B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A86B]"
        >
          مجوهرات أيمن رزق
        </a>

        {/* Zone 2: 4 Concise Single-Line Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-8 text-sm font-normal text-[#A6A095]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F4F1EA] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-right after:scale-x-0 after:bg-[#C8A86B] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:text-[#F4F1EA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onVisitBoutique}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center border border-[#C8A86B]/70 bg-transparent px-5 py-2 text-xs font-medium tracking-wide text-[#F4F1EA] transition-colors duration-150 hover:bg-[#C8A86B] hover:text-[#09090B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A86B]"
          >
            زيارة المعرض
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex md:hidden h-11 w-11 -ml-2 items-center justify-center text-[#F4F1EA] transition-colors hover:text-[#C8A86B] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A86B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0B0B0E]/98 backdrop-blur-lg px-5 py-5">
          <nav aria-label="القائمة للجوال" className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center text-base text-[#F4F1EA] transition-colors active:text-[#C8A86B] hover:text-[#C8A86B]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={handleMobileAction}
                className="inline-flex min-h-[48px] w-full items-center justify-center border border-[#C8A86B] bg-[#C8A86B] px-5 py-3 text-sm font-medium text-[#09090B] transition-colors hover:bg-[#D5B87E] cursor-pointer"
              >
                زيارة معرض رد سي مول
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
