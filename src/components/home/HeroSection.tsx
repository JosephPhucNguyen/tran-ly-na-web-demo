import { ArrowRight } from 'lucide-react';
import { assetUrl } from '../../lib/assets';

interface HeroSectionProps {
  onStartJourney: () => void;
  onReadLatest: () => void;
}

export function HeroSection({ onStartJourney, onReadLatest }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-gold-line/60 bg-paper"
    >
      {/* Background artwork blended seamlessly into antique ivory paper */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24 sm:pt-12 sm:pb-28 lg:pt-14 lg:pb-32">
        {/* Right-side hero art (Desktop) */}
        <div
          className="hidden md:block absolute right-0 top-0 bottom-0 w-[62%] lg:w-[60%] pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={assetUrl('images/hero-art.png')}
            alt=""
            className="w-full h-full object-cover object-left-top opacity-95"
          />
          {/* Left & bottom paper fade for seamless editorial blend */}
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-paper to-transparent" />
        </div>

        {/* Mobile hero banner preview matching Mockup A phone view */}
        <div className="md:hidden relative mb-6 rounded-2xl overflow-hidden border border-gold-line/80 shadow-sm">
          <img
            src={assetUrl('images/hero-art.png')}
            alt="Minh họa Đông Tây giao hòa Trần Ly Na"
            className="w-full h-48 object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-paper/90 to-transparent" />
        </div>

        {/* Text Column */}
        <div className="relative z-10 max-w-xl">
          <h1 className="font-serif italic font-semibold text-4xl sm:text-5xl lg:text-[54px] leading-[1.15] text-cinnabar tracking-tight">
            Khám phá
            <br />
            tri thức huyền học,
            <br />
            kiến tạo cuộc sống an nhiên
          </h1>

          {/* Small Tai Chi divider matching Mockup A */}
          <div className="my-4 flex items-center gap-3 text-cinnabar/80" aria-hidden="true">
            <span className="h-px w-14 bg-gold/70" />
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9 9 9 0 0 0 0-18Z"
                fill="currentColor"
              />
              <circle cx="12" cy="7.5" r="1.3" fill="#F7F4EF" />
              <circle cx="12" cy="16.5" r="1.3" fill="currentColor" />
            </svg>
            <span className="h-px w-14 bg-gold/70" />
          </div>

          <p className="text-sm sm:text-base text-ink/85 leading-relaxed max-w-md">
            Kết nối Đông – Tây, chiêm nghiệm sâu sắc, ứng dụng thực tiễn cho hành trình
            tỉnh thức của bạn.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartJourney}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cinnabar hover:bg-ungdung text-[#FBF7EE] text-sm font-medium shadow-sm transition-all cursor-pointer"
            >
              <span>Bắt đầu hành trình</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onReadLatest}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-paper/90 hover:bg-warm text-ink border border-gold text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Đọc Tản mạn mới nhất</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
