import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { assetUrl } from '../../lib/assets';
import type { CategoryMeta } from '../../data/types';

interface CategoryCardsProps {
  onSelectCategory: (sectionId: string) => void;
}

function CategoryArchCard({
  cat,
  onClick,
  compact = false,
}: {
  cat: CategoryMeta;
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex flex-col items-center text-center bg-card rounded-2xl border border-gold/65 p-1.5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      {/* Inner double-line frame */}
      <div className="w-full h-full flex flex-col items-center rounded-[13px] border border-gold-line/80 overflow-hidden bg-card pb-3.5">
        {/* Arched illustration frame */}
        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-t-[12px] border-b border-gold-line/70">
          <img
            src={assetUrl(cat.image)}
            alt={cat.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Subtle top arch highlight */}
          <div
            className="absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-card/90 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Title & subtitle */}
        <div className={`px-1.5 sm:px-2 flex-1 flex flex-col items-center justify-between w-full ${compact ? 'pt-2 pb-0.5' : 'pt-2.5'}`}>
          <div>
            <h2
              className={`font-serif font-bold ${
                compact
                  ? 'text-[13px] tracking-normal whitespace-nowrap'
                  : 'text-base sm:text-lg tracking-wider'
              }`}
              style={{ color: cat.accentHex }}
            >
              {compact
                ? cat.key === 'vanxuong'
                  ? 'Văn Xương'
                  : cat.key === 'tangthu'
                    ? 'Tàng Thư'
                    : cat.key === 'vandap'
                      ? 'Vấn Đáp'
                      : cat.key === 'tusu'
                        ? 'Tự Sự'
                        : 'Ứng Dụng'
                : cat.title}
            </h2>
            <p className="mt-0.5 sm:mt-1 text-[10.5px] sm:text-xs text-ink-muted leading-snug whitespace-pre-line">
              {compact ? cat.mobileSubtitle : cat.subtitle}
            </p>
          </div>

          {!compact && (
            <span
              className="mt-3 w-6 h-6 rounded-full flex items-center justify-center text-paper transition-transform duration-300 group-hover:translate-x-0.5"
              style={{ backgroundColor: cat.accentHex }}
              aria-hidden="true"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export function CategoryCards({ onSelectCategory }: CategoryCardsProps) {
  const firstThree = CATEGORIES.slice(0, 3);
  const lastTwo = CATEGORIES.slice(3, 5);

  return (
    <section
      aria-label="5 Chuyên mục chính"
      className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 -mt-14 sm:-mt-16"
    >
      {/* Desktop: 5 columns in 1 row matching Mockup A */}
      <div className="hidden md:grid grid-cols-5 gap-3.5 lg:gap-4">
        {CATEGORIES.map((cat) => (
          <CategoryArchCard
            key={cat.key}
            cat={cat}
            onClick={() => onSelectCategory(cat.sectionId)}
          />
        ))}
      </div>

      {/* Mobile: 3 on top + 2 centered below matching Mockup A iPhone preview */}
      <div className="md:hidden space-y-3">
        <div className="grid grid-cols-3 gap-2.5">
          {firstThree.map((cat) => (
            <CategoryArchCard
              key={cat.key}
              cat={cat}
              compact
              onClick={() => onSelectCategory(cat.sectionId)}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2.5 max-w-[68%] mx-auto">
          {lastTwo.map((cat) => (
            <CategoryArchCard
              key={cat.key}
              cat={cat}
              compact
              onClick={() => onSelectCategory(cat.sectionId)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
