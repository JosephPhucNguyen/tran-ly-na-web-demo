import { assetUrl } from '../../lib/assets';

export function Footer() {
  return (
    <footer className="mt-20">
      {/* Mystical East Asian Banner matching Mockup A */}
      <div className="relative overflow-hidden bg-indigo-slate text-paper border-t-2 border-gold/60">
        <img
          src={assetUrl('images/footer-left.png')}
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute left-0 top-0 h-full w-auto max-w-[36%] object-cover object-left opacity-90 pointer-events-none select-none"
        />
        <img
          src={assetUrl('images/footer-right.png')}
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute right-0 top-0 h-full w-auto max-w-[36%] object-cover object-right opacity-90 pointer-events-none select-none"
        />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-indigo-slate/15 via-indigo-slate/92 to-indigo-slate/15 pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 py-12 sm:py-16 text-center">
          <p className="font-serif italic text-2xl sm:text-3xl md:text-[32px] leading-snug text-[#F5ECD9] drop-shadow-sm">
            “Hiểu mình, hiểu đời,
            <br />
            để sống an nhiên và hạnh phúc hơn”
          </p>
          <div className="mt-5 flex items-center justify-center gap-3 text-gold/85">
            <span className="h-px w-12 bg-gold/50" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-sans text-[#DFCFAF]">
              Trần Ly Na · East-West Sanctuary
            </span>
            <span className="h-px w-12 bg-gold/50" />
          </div>
        </div>
      </div>

      {/* Bottom Legal & Meta Bar */}
      <div className="bg-paper border-t border-gold-line/70 py-6 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <div>
            © {new Date().getFullYear()} <span className="font-medium text-ink">Trần Ly Na</span> — The Art of Esoteric Living. Bản Web Demo thử nghiệm.
          </div>
          <div className="flex items-center gap-4">
            <a href="#van-xuong" className="hover:text-cinnabar transition-colors">Văn Xương</a>
            <a href="#tang-thu" className="hover:text-cinnabar transition-colors">Tàng Thư</a>
            <a href="#van-dap" className="hover:text-cinnabar transition-colors">Vấn Đáp</a>
            <a href="#tap-chi" className="hover:text-cinnabar transition-colors">Tự Sự</a>
            <a href="#ung-dung" className="hover:text-cinnabar transition-colors">Ứng Dụng</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
