import { useState, useMemo, useEffect } from 'react';
import { Search, X, BookOpen, HelpCircle, Sparkles } from 'lucide-react';
import { ARTICLES } from '../../data/articles';
import { BOOK_REVIEWS } from '../../data/books';
import { GLOSSARY } from '../../data/glossary';
import type { Article } from '../../data/types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function SearchModal({
  open,
  onClose,
  onSelectArticle,
  onNavigateSection,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        articles: ARTICLES.slice(0, 3),
        books: BOOK_REVIEWS.slice(0, 2),
        glossary: GLOSSARY.slice(0, 4),
      };
    }
    return {
      articles: ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.discipline.toLowerCase().includes(q) ||
          a.lifeTopic.toLowerCase().includes(q),
      ),
      books: BOOK_REVIEWS.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.summary.toLowerCase().includes(q),
      ),
      glossary: GLOSSARY.filter(
        (g) =>
          g.term.toLowerCase().includes(q) || g.shortDef.toLowerCase().includes(q),
      ),
    };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-ink/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nội dung"
    >
      <div
        className="w-full max-w-xl rounded-xl bg-paper border border-gold shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gold-line bg-card">
          <Search className="w-5 h-5 text-gold shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài viết, đầu sách, thuật ngữ (vd: Tarot, Dụng Thần, Thoán từ)..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-ink-muted hover:text-ink cursor-pointer"
            aria-label="Đóng tìm kiếm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {/* Articles */}
          {results.articles.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-tusu" />
                Bài viết ({results.articles.length})
              </div>
              <div className="space-y-1.5">
                {results.articles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectArticle(art);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-warm transition-colors cursor-pointer"
                  >
                    <div className="font-serif font-semibold text-base text-ink">
                      {art.title}
                    </div>
                    <div className="text-xs text-ink-muted line-clamp-1">
                      {art.discipline} · {art.lifeTopic}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Books */}
          {results.books.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-tangthu" />
                Tàng Thư ({results.books.length})
              </div>
              <div className="space-y-1.5">
                {results.books.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateSection('tang-thu');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-warm transition-colors cursor-pointer"
                  >
                    <div className="font-serif font-semibold text-base text-tangthu">
                      {book.title}
                    </div>
                    <div className="text-xs text-ink-muted">
                      {book.author} · {book.discipline}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Glossary */}
          {results.glossary.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-vandap" />
                Góc Thuật Ngữ ({results.glossary.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {results.glossary.map((g) => (
                  <div
                    key={g.term}
                    className="p-2.5 rounded-lg bg-card border border-gold-line/70"
                  >
                    <div className="font-serif font-semibold text-sm text-cinnabar">
                      {g.term}{' '}
                      <span className="font-sans text-[10px] text-ink-muted font-normal">
                        ({g.origin})
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                      {g.shortDef}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {results.articles.length === 0 &&
            results.books.length === 0 &&
            results.glossary.length === 0 && (
              <p className="text-center text-sm text-ink-muted py-6">
                Không tìm thấy kết quả phù hợp với “{query}”.
              </p>
            )}
        </div>
      </div>
    </div>
  );
}
