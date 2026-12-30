import { Award } from 'lucide-react';
import { CREDENTIALS } from '../../data/credentials';

export function VanXuongTimeline() {
  return (
    <section id="van-xuong" className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-vanxuong">
            Văn Xương · Học thuật & Bằng cấp
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mt-1">
            Dấu Ấn Tu Tập & Chứng Nhận Chuyên Môn
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-ink-muted max-w-md">
          Mỗi hệ thống tri thức được tiếp nhận bài bản từ cả cổ học phương Đông lẫn tâm lý
          biểu tượng phương Tây.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CREDENTIALS.map((cred) => (
          <div
            key={cred.id}
            className="relative rounded-xl bg-card border border-gold/65 p-1 shadow-xs"
          >
            <div className="h-full rounded-[10px] border border-vanxuong/20 p-5 flex flex-col justify-between bg-card">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif font-semibold text-sm text-vanxuong">
                    {cred.year}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-vanxuong/10 text-vanxuong border border-vanxuong/20">
                    {cred.tradition}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-ink leading-snug">
                  {cred.title}
                </h3>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-vanxuong/90 font-medium">
                  <Award className="w-3.5 h-3.5 shrink-0 text-gold" />
                  <span>{cred.institution}</span>
                </div>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                  {cred.note}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
