import { useState } from 'react';
import { Menu, Search, X, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';

interface HeaderProps {
  onOpenSearch: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Header({ onOpenSearch, onNavigateSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/92 backdrop-blur-md border-b border-gold-line/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Mark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Trần Ly Na - Trang chủ"
        >
          <svg
            className="w-9 h-9 sm:w-10 sm:h-10 text-cinnabar shrink-0 transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M24 10C21 16 20 23 24 31C28 23 27 16 24 10Z"
              stroke="currentColor"
              strokeWidth="1.8"
              fill="currentColor"
              fillOpacity="0.1"
            />
            <path
              d="M24 31C18 27 13 21 13 15C18 16 21.5 21 24 31Z"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="currentColor"
              fillOpacity="0.06"
            />
            <path
              d="M24 31C30 27 35 21 35 15C30 16 26.5 21 24 31Z"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="currentColor"
              fillOpacity="0.06"
            />
            <path
              d="M24 32C15 32 9 27 7 22C13 22 18 26 24 32Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M24 32C33 32 39 27 41 22C35 22 30 26 24 32Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M14 36H34" stroke="#B89758" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <div className="leading-tight">
            <div className="font-serif text-lg sm:text-2xl font-semibold tracking-wide text-cinnabar">
              TRẦN LY NA
            </div>
            <div className="font-serif italic text-[11px] sm:text-xs text-ink-muted -mt-0.5">
              The Art of Esoteric Living
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Điều hướng chính">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => handleNav(cat.sectionId)}
              className="inline-flex items-center gap-1 text-sm font-medium text-ink/85 hover:text-cinnabar transition-colors cursor-pointer"
            >
              <span>
                {cat.key === 'vanxuong'
                  ? 'Văn Xương'
                  : cat.key === 'tangthu'
                    ? 'Tàng Thư'
                    : cat.key === 'vandap'
                      ? 'Vấn Đáp'
                      : cat.key === 'tusu'
                        ? 'Tự Sự'
                        : 'Ứng Dụng'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-gold" />
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-2 rounded-full text-ink/80 hover:text-cinnabar hover:bg-warm transition-colors cursor-pointer"
            aria-label="Tìm kiếm bài viết, sách và thuật ngữ"
            title="Tìm kiếm"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-full text-ink/80 hover:text-cinnabar hover:bg-warm transition-colors cursor-pointer"
            aria-label="Mở trình đơn"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gold-line/70 bg-paper px-4 py-4 shadow-md">
          <div className="grid grid-cols-1 gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleNav(cat.sectionId)}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-left hover:bg-warm transition-colors"
              >
                <span className="font-serif text-base font-semibold" style={{ color: cat.accentHex }}>
                  {cat.title}
                </span>
                <span className="text-xs text-ink-muted">{cat.mobileSubtitle}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
