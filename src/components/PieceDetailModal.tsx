import { X } from 'lucide-react';
import { useEffect } from 'react';
import { BOUTIQUE_INFO, MaisonPiece } from '../data/maisonData';
import { ResilientImage } from './ResilientImage';

interface PieceDetailModalProps {
  piece: MaisonPiece | null;
  onClose: () => void;
  onVisitBoutique: () => void;
}

export function PieceDetailModal({
  piece,
  onClose,
  onVisitBoutique,
}: PieceDetailModalProps) {
  useEffect(() => {
    if (!piece) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [piece, onClose]);

  if (!piece) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="piece-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92dvh] sm:max-h-[90vh] w-full max-w-4xl overflow-y-auto border-t sm:border border-white/[0.12] bg-[#0D0D10]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#0D0D10]/95 backdrop-blur-md px-5 sm:px-6 py-3.5 sm:py-4">
          <div className="flex items-center gap-2 text-xs text-[#A6A095] min-w-0">
            <span className="truncate">{BOUTIQUE_INFO.name}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#C8A86B] shrink-0">{piece.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة التفاصيل"
            className="inline-flex h-11 w-11 -ml-2 items-center justify-center text-[#A6A095] transition-colors hover:text-[#F4F1EA] shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A86B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#09090B]">
            <div className="aspect-[4/3] md:aspect-auto md:h-full w-full">
              <ResilientImage
                src={piece.image}
                alt={piece.imageAlt}
                fallbackTitle={piece.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-6 p-5 sm:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A6A095]">
                <span>{piece.metal}</span>
                <span aria-hidden="true">·</span>
                <span>{piece.gemstone}</span>
              </div>

              <h3
                id="piece-modal-title"
                className="mt-2.5 sm:mt-3 font-display text-2xl sm:text-3xl font-normal text-[#F4F1EA]"
              >
                {piece.title}
              </h3>

              <p className="mt-2 text-sm text-[#D6D0C4]">{piece.subtitle}</p>

              <p className="mt-4 text-sm font-light leading-[1.85] text-[#B8B2A7]">
                {piece.description}
              </p>

              <div className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                <p className="text-xs text-[#C8A86B]">خصائص الصياغة والأحجار</p>
                <ul className="space-y-2 text-sm font-light text-[#D6D0C4]">
                  {piece.craftsmanshipNotes.map((note) => (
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

              <div className="mt-6 border-t border-white/[0.08] pt-4 space-y-1.5 text-xs text-[#A6A095]">
                <p>
                  <span className="text-[#F4F1EA]">المتوفر: </span>
                  {piece.suiteContents}
                </p>
                <p>
                  <span className="text-[#F4F1EA]">الانتقاء: </span>
                  {piece.originNote}
                </p>
                <p>{piece.availability}</p>
              </div>
            </div>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onVisitBoutique}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center bg-[#C8A86B] px-5 py-3 text-xs font-medium text-[#09090B] transition-colors duration-150 hover:bg-[#D7B97E] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
              >
                موقع المعرض وأوقات الزيارة
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center border border-white/[0.14] px-5 py-2.5 text-xs text-[#D6D0C4] transition-colors hover:border-white/30 hover:text-[#F4F1EA] whitespace-nowrap cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
