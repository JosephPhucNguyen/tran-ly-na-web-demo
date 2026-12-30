import { useEffect } from 'react';
import { Clock, X, BookOpen } from 'lucide-react';
import type { Article } from '../../data/types';
import { CATEGORIES } from '../../data/categories';
import { assetUrl } from '../../lib/assets';
import { EastWestDivider } from '../layout/EastWestDivider';
import { GlossaryText } from './GlossaryTooltip';
import { ActionableBox } from './ActionableBox';

interface ArticleDrawerProps {
  article: Article | null;
  onClose: () => void;
}

export function ArticleDrawer({ article, onClose }: ArticleDrawerProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const catMeta = CATEGORIES.find((c) => c.key === article.category);
  const accentHex = catMeta?.accentHex ?? '#4A6B5D';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-drawer-title"
    >
      <div
        className="relative w-full max-w-2xl h-full overflow-y-auto bg-paper border-l border-gold-line shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top sticky bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-4 bg-paper/95 backdrop-blur border-b border-gold-line/70">
          <div className="flex items-center gap-2 text-xs text-ink-muted">
            <BookOpen className="w-4 h-4 text-gold" />
            <span>Rê chuột hoặc chạm vào từ gạch chấm để xem thuật ngữ</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-warm text-ink-muted hover:text-ink transition-colors cursor-pointer"
            aria-label="Đóng bài viết"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <article className="px-5 sm:px-8 py-7 sm:py-9">
          {/* Dual Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span
              className="text-xs font-medium px-2.5 py-1 rounded-full border"
              style={{
                color: accentHex,
                borderColor: `${accentHex}45`,
                backgroundColor: `${accentHex}12`,
              }}
            >
              Bộ môn: {article.discipline}
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-warm text-ink-muted border border-gold-line">
              Chủ đề: {article.lifeTopic}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-ink-muted ml-auto">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h2
            id="article-drawer-title"
            className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight"
          >
            {article.title}
          </h2>
          <p className="mt-2 text-xs text-ink-muted">{article.publishedAt}</p>

          <div className="mt-5 overflow-hidden rounded-xl border border-gold-line/80">
            <img
              src={assetUrl(article.image)}
              alt={article.title}
              className="w-full h-56 sm:h-64 object-cover"
            />
          </div>

          <p className="mt-6 font-serif italic text-lg text-ink/85 leading-relaxed border-l-2 border-gold pl-4">
            {article.excerpt}
          </p>

          <EastWestDivider className="my-7" />

          <div className="space-y-5 text-[15.5px] leading-[1.85] text-ink/92">
            {article.paragraphs.map((p, idx) => (
              <p key={idx}>
                <GlossaryText text={p} />
              </p>
            ))}
          </div>

          <ActionableBox data={article.actionableBox} accentHex={accentHex} />
        </article>
      </div>
    </div>
  );
}
