import { useState, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';
import { QA_ITEMS } from '../../data/qa';
import type { QaItem } from '../../data/types';

type QaFilter = 'Tất cả' | QaItem['discipline'];
const FILTERS: QaFilter[] = ['Tất cả', 'Tarot', 'Kinh Dịch', 'Bát Tự', 'Chữa lành'];

export function QaAccordion() {
  const [filter, setFilter] = useState<QaFilter>('Tất cả');
  const [openId, setOpenId] = useState<string | null>(QA_ITEMS[0]?.id ?? null);

  const items = useMemo(() => {
    if (filter === 'Tất cả') return QA_ITEMS;
    return QA_ITEMS.filter((q) => q.discipline === filter);
  }, [filter]);

  return (
    <section id="van-dap" className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 scroll-mt-24">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-vandap">
          Vấn Đáp · Giải đáp & Khai mở
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mt-1">
          Góc Hỏi Đáp Huyền Học Ứng Dụng
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Những băn khoăn thường gặp khi tiếp cận Tarot, Kinh Dịch, Bát Tự và hành trình
          chữa lành nội tâm.
        </p>
      </div>

      {/* Filter pills */}
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-vandap text-paper shadow-xs'
                  : 'bg-card text-ink-muted border border-gold-line hover:border-vandap/60 hover:text-ink'
              }`}
            >
              {f === 'Tất cả' ? 'Tất cả câu hỏi' : `[${f}]`}
            </button>
          );
        })}
      </div>

      {/* Accordion list */}
      <div className="mt-7 space-y-3">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-xl bg-card border transition-colors ${
                isOpen ? 'border-vandap/70 shadow-xs' : 'border-gold-line/80'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-vandap/12 text-vandap border border-vandap/30 shrink-0">
                    {item.discipline}
                  </span>
                  <span className="font-serif text-lg sm:text-xl font-semibold text-ink">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-vandap shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-ink/88 border-t border-gold-line/50">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
