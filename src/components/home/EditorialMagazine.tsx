import { useState, useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Compass,
  Layers,
  Scale,
  Star,
} from 'lucide-react';
import { ARTICLES } from '../../data/articles';
import { BOOK_REVIEWS } from '../../data/books';
import type { Article, DisciplineTag, LifeTopicTag } from '../../data/types';
import { assetUrl } from '../../lib/assets';

export type QuickToolId = 'tuvi' | 'trachnhat' | 'tarot' | 'battu';

interface EditorialMagazineProps {
  onSelectArticle: (article: Article) => void;
  onSelectQuickTool: (tool: QuickToolId) => void;
}

const DISCIPLINES: ('Tất cả' | DisciplineTag)[] = [
  'Tất cả',
  'Tarot',
  'Kinh Dịch',
  'Bát Tự',
  'Trạch Nhật',
  'Chiêm tinh',
  'Chữa lành',
];

const LIFE_TOPICS: ('Tất cả' | LifeTopicTag)[] = [
  'Tất cả',
  'Hiểu bản thân',
  'Ra quyết định',
  'Quản trị cảm xúc',
  'Nhịp điệu thời vận',
];

const QUICK_TOOLS: { id: QuickToolId; label: string; icon: typeof Compass }[] = [
  { id: 'tuvi', label: 'Lập lá số\nTử Vi', icon: Compass },
  { id: 'trachnhat', label: 'Xem ngày\ntốt xấu', icon: CalendarDays },
  { id: 'tarot', label: 'Bài Tarot\nthông điệp', icon: Layers },
  { id: 'battu', label: 'Bát Tự\nCân Bằng', icon: Scale },
];

export function EditorialMagazine({
  onSelectArticle,
  onSelectQuickTool,
}: EditorialMagazineProps) {
  const [selectedDiscipline, setSelectedDiscipline] = useState<'Tất cả' | DisciplineTag>(
    'Tất cả',
  );
  const [selectedTopic, setSelectedTopic] = useState<'Tất cả' | LifeTopicTag>('Tất cả');

  const filteredArticles = useMemo(() => {
    return ARTICLES.filter((art) => {
      const matchDiscipline =
        selectedDiscipline === 'Tất cả' || art.discipline === selectedDiscipline;
      const matchTopic = selectedTopic === 'Tất cả' || art.lifeTopic === selectedTopic;
      return matchDiscipline && matchTopic;
    });
  }, [selectedDiscipline, selectedTopic]);

  const leadArticle = filteredArticles[0] ?? ARTICLES[0];
  const sideArticles = filteredArticles.slice(1, 5);

  return (
    <section id="tap-chi" className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
      {/* Row 1: Featured Articles (Left ~65%) + Quick Esoteric Tools Panel (Right ~35%) matching Mockup A */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
        {/* Left: Featured Articles */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-tusu" aria-hidden="true" />
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-cinnabar">
                Bài viết nổi bật
              </h2>
            </div>
            <span className="text-xs text-ink-muted">
              Lọc theo Bộ môn hoặc Vấn đề đời sống
            </span>
          </div>

          {/* Dual-Layer Filter Bar */}
          <div className="mb-5 p-3.5 rounded-xl bg-warm/70 border border-gold-line/70 space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mr-1.5">
                Bộ môn:
              </span>
              {DISCIPLINES.map((d) => {
                const active = selectedDiscipline === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDiscipline(d)}
                    className={`px-2.5 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-tusu text-paper font-medium'
                        : 'bg-card text-ink-muted hover:text-ink border border-gold-line/80'
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mr-1.5">
                Vấn đề:
              </span>
              {LIFE_TOPICS.map((t) => {
                const active = selectedTopic === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTopic(t)}
                    className={`px-2.5 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-cinnabar text-paper font-medium'
                        : 'bg-card text-ink-muted hover:text-ink border border-gold-line/80'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="rounded-xl bg-card border border-gold-line p-8 text-center">
              <p className="text-sm text-ink-muted">
                Chưa có bài viết nào trùng cả hai bộ lọc này.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDiscipline('Tất cả');
                  setSelectedTopic('Tất cả');
                }}
                className="mt-3 text-xs font-medium text-cinnabar underline cursor-pointer"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-card/85 rounded-2xl border border-gold-line/80 p-4 sm:p-5 shadow-sm">
              {/* Lead Featured Card */}
              <div className="md:col-span-7 flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectArticle(leadArticle)}
                  className="group text-left flex flex-col h-full cursor-pointer"
                >
                  <div className="overflow-hidden rounded-xl border border-gold-line/80 aspect-[16/10]">
                    <img
                      src={assetUrl(leadArticle.image)}
                      alt={leadArticle.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-tusu/10 text-tusu border border-tusu/25">
                      {leadArticle.discipline}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-warm text-ink-muted border border-gold-line">
                      {leadArticle.lifeTopic}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-cinnabar group-hover:underline leading-snug">
                    {leadArticle.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed line-clamp-3">
                    {leadArticle.excerpt}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-cinnabar">
                    <span>Đọc tiếp</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </div>

              {/* Side compact list matching Mockup A */}
              <div className="md:col-span-5 flex flex-col justify-between divide-y divide-gold-line/60">
                {sideArticles.length > 0 ? (
                  sideArticles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onSelectArticle(art)}
                      className="group flex items-start gap-3 py-3 first:pt-0 last:pb-0 text-left cursor-pointer"
                    >
                      <img
                        src={assetUrl(art.image)}
                        alt={art.title}
                        className="w-16 h-14 rounded-lg object-cover border border-gold-line/70 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-tusu font-medium">
                          {art.discipline} · {art.readTime}
                        </div>
                        <h4 className="font-serif text-base font-semibold text-ink group-hover:text-cinnabar transition-colors leading-snug line-clamp-2">
                          {art.title}
                        </h4>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="text-xs text-ink-muted py-4">
                    Đang hiển thị 1 bài viết phù hợp nhất với bộ lọc của bạn.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right: Quick Esoteric Tools Panel (matching Mockup A right ornate box) */}
        <aside className="lg:col-span-4">
          <div className="relative rounded-2xl bg-warm/90 border border-gold p-1.5 shadow-sm">
            <div className="rounded-[13px] border border-gold-line bg-card/85 px-5 py-6 text-center">
              <h3 className="font-serif text-2xl font-semibold text-cinnabar">
                Công cụ huyền học nhanh
              </h3>
              <p className="mt-1 text-xs text-ink-muted">
                Trải nghiệm tương tác trực tiếp ngay trên trang
              </p>

              <div className="mt-5 grid grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
                {QUICK_TOOLS.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => onSelectQuickTool(tool.id)}
                      className="group flex flex-col items-center gap-2 cursor-pointer"
                    >
                      <span className="w-12 h-12 rounded-full bg-warm border border-gold/80 flex items-center justify-center text-tangthu group-hover:bg-ungdung group-hover:text-paper group-hover:border-ungdung transition-colors shadow-xs">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] leading-tight text-ink font-medium whitespace-pre-line group-hover:text-cinnabar">
                        {tool.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onSelectQuickTool('tarot')}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-cinnabar hover:bg-ungdung text-[#FBF7EE] text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Khám phá ngay</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mini Sanctuary Note */}
          <div className="mt-4 rounded-xl bg-card/80 border border-gold-line/80 p-4 text-xs leading-relaxed text-ink-muted">
            <span className="font-serif italic text-sm font-semibold text-tusu block mb-1">
              Mẹo đọc bài hiệu quả
            </span>
            Mỗi bài viết chuyên sâu đều đính kèm khung{' '}
            <strong className="text-ink">Ứng Dụng Thực Tế</strong> ở cuối bài và giải thích
            thuật ngữ khi rê chuột vào các từ có nét gạch chấm vàng đồng.
          </div>
        </aside>
      </div>

      {/* Row 2: Tàng Thư — Bookshelf Reviews (Accent: Sandalwood Brown #7C4D2B) */}
      <div id="tang-thu" className="mt-16 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-tangthu">
              Tàng Thư · Điểm sách & Cổ thư
            </span>
            <h2 className="font-serif text-3xl font-semibold text-ink mt-1">
              Kệ Sách Chiêm Nghiệm & Bình Giải
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-tangthu font-medium">
            <BookOpen className="w-4 h-4" />
            {BOOK_REVIEWS.length} đầu sách tuyển chọn
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {BOOK_REVIEWS.map((book) => (
            <article
              key={book.id}
              className="flex flex-col justify-between rounded-xl bg-card border border-tangthu/25 p-5 shadow-xs hover:border-tangthu/60 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded-full bg-tangthu/10 text-tangthu font-medium">
                    {book.discipline}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-gold" aria-label={`Đánh giá ${book.rating} trên 5`}>
                    {Array.from({ length: book.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-gold text-gold" />
                    ))}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-tangthu leading-snug">
                  {book.title}
                </h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  {book.author} · {book.year}
                </p>
                <p className="mt-3 text-sm text-ink/85 leading-relaxed">
                  {book.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gold-line/70">
                <p className="font-serif italic text-sm text-tangthu/90">
                  “{book.highlightQuote}”
                </p>
                <p className="mt-1.5 text-xs text-ink-muted">
                  <strong className="text-ink">Điểm đúc kết:</strong> {book.keyTakeaway}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
