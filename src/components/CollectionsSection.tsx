import { ArrowUpLeft } from 'lucide-react';
import {
  COLLECTION_FILTERS,
  CollectionCategory,
  MAISON_PIECES,
  MaisonPiece,
} from '../data/maisonData';
import { ResilientImage } from './ResilientImage';

interface CollectionsSectionProps {
  activeCategory: CollectionCategory;
  onCategoryChange: (category: CollectionCategory) => void;
  onSelectPiece: (piece: MaisonPiece) => void;
  onVisitBoutique: () => void;
}

export function CollectionsSection({
  activeCategory,
  onCategoryChange,
  onSelectPiece,
  onVisitBoutique,
}: CollectionsSectionProps) {
  // On "all", showcase the 4 core jewelry suites in a balanced 2x2 gallery
  // (Luxury watches also have their own filter tab and full showcase in the Heritage & Horology section below)
  const galleryPieces =
    activeCategory === 'all'
      ? MAISON_PIECES.filter((item) => item.category !== 'watches')
      : MAISON_PIECES.filter((item) => item.category === activeCategory);

  const focusedPiece = activeCategory !== 'all' ? galleryPieces[0] : null;

  return (
    <section
      id="collections"
      className="border-t border-white/[0.08] bg-[#0D0D11]/55 py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <p className="text-xs tracking-wide text-[#C8A86B]">
              01. مجموعات الدار
            </p>
            <h2 className="mt-2.5 sm:mt-3 font-display text-[clamp(1.75rem,6vw,2.75rem)] font-normal leading-tight text-[#F4F1EA] [text-wrap:balance]">
              الأحجار الكريمة الطبيعية والذهب الأبيض والفل
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] font-light leading-relaxed text-[#A6A095]">
              تشكيلات مختارة تُعرض داخل صالة الدار في رد سي مول بجدة، وتُصاغ
              بعناية تجمع بين نقاء الأحجار الطبيعية وتوازن التفاصيل.
            </p>
          </div>

          {/* Interactive Category Filter Bar (Swipeable on Mobile) */}
          <div className="-mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label="تصفية مجموعات المجوهرات"
              className="inline-flex sm:flex sm:flex-wrap items-center gap-1.5 border border-white/[0.08] bg-[#09090B] p-1 min-w-max sm:min-w-0"
            >
              {COLLECTION_FILTERS.map((filter) => {
                const isActive = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(filter.id)}
                    className={`min-h-[42px] sm:min-h-[38px] px-4 sm:px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A86B] ${
                      isActive
                        ? 'bg-[#C8A86B] text-[#09090B]'
                        : 'text-[#A6A095] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* All Collections: Balanced 2x2 Gallery */}
        {activeCategory === 'all' && (
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {galleryPieces.map((piece) => (
              <article
                key={piece.id}
                className="group flex flex-col border border-white/[0.08] bg-[#111114] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectPiece(piece)}
                  aria-label={`عرض تفاصيل ${piece.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#09090B] text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A86B]"
                >
                  <ResilientImage
                    src={piece.image}
                    alt={piece.imageAlt}
                    fallbackTitle={piece.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 lg:p-8">
                  <div>
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A6A095]">
                      <span>{piece.metal}</span>
                      <span aria-hidden="true">·</span>
                      <span>{piece.gemstone}</span>
                    </div>

                    <h3 className="mt-2.5 sm:mt-3 font-display text-2xl font-normal text-[#F4F1EA]">
                      {piece.title}
                    </h3>

                    <p className="mt-2 text-sm font-light leading-[1.8] text-[#B8B2A7]">
                      {piece.description}
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-6 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4 sm:pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectPiece(piece)}
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#F4F1EA] transition-colors duration-150 hover:text-[#C8A86B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:underline"
                    >
                      <span>معاينة المواصفات</span>
                      <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <span className="text-xs text-[#8D877D]">
                      رد سي مول · بوابة 5
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Focused Single-Category Editorial Dossier */}
        {focusedPiece && (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch border border-white/[0.08] bg-[#111114]">
            <div className="lg:col-span-7 relative overflow-hidden bg-[#09090B]">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full">
                <ResilientImage
                  src={focusedPiece.image}
                  alt={focusedPiece.imageAlt}
                  fallbackTitle={focusedPiece.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#C8A86B]">
                  <span>{focusedPiece.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{focusedPiece.metal}</span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-normal text-[#F4F1EA]">
                  {focusedPiece.title}
                </h3>

                <p className="mt-2 text-sm text-[#D6D0C4]">
                  {focusedPiece.subtitle}
                </p>

                <p className="mt-5 text-[15px] font-light leading-[1.85] text-[#B8B2A7]">
                  {focusedPiece.description}
                </p>

                <div className="mt-7 space-y-3 border-t border-white/[0.08] pt-6">
                  <p className="text-xs text-[#A6A095]">تفاصيل الصياغة</p>
                  <ul className="space-y-2.5 text-sm font-light leading-relaxed text-[#D6D0C4]">
                    {focusedPiece.craftsmanshipNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-3 shrink-0 bg-[#C8A86B]"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-5 space-y-1.5 text-xs text-[#A6A095]">
                  <p>
                    <span className="text-[#F4F1EA]">محتويات التشكيلة: </span>
                    {focusedPiece.suiteContents}
                  </p>
                  <p>{focusedPiece.availability}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={onVisitBoutique}
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center bg-[#C8A86B] px-6 py-2.5 text-xs font-medium text-[#09090B] transition-colors duration-150 hover:bg-[#D7B97E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
                >
                  موقع المعرض وأوقات الزيارة
                </button>
                <button
                  type="button"
                  onClick={() => onCategoryChange('all')}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center px-3 text-xs text-[#A6A095] transition-colors hover:text-[#F4F1EA] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  العودة لجميع المجموعات
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
