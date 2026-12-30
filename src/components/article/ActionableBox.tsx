import { Compass, Footprints, HelpCircle } from 'lucide-react';
import type { ActionableBoxData } from '../../data/types';

interface ActionableBoxProps {
  data: ActionableBoxData;
  accentHex?: string;
}

export function ActionableBox({ data, accentHex = '#4A6B5D' }: ActionableBoxProps) {
  return (
    <div
      className="mt-8 rounded-xl bg-warm/80 p-5 sm:p-6 border"
      style={{ borderColor: `${accentHex}55` }}
    >
      <div className="flex items-center gap-2 pb-3 mb-4 border-b border-gold-line/80">
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: accentHex }}
        />
        <h4
          className="font-serif text-xl font-semibold tracking-wide"
          style={{ color: accentHex }}
        >
          Ứng Dụng Thực Tế
        </h4>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-ink">
        <div className="flex items-start gap-3">
          <Compass className="w-4 h-4 mt-1 shrink-0 text-gold" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-0.5">
              Góc nhìn thực tế
            </div>
            <p>{data.perspective}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Footprints className="w-4 h-4 mt-1 shrink-0 text-gold" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-0.5">
              Lời khuyên hành động
            </div>
            <p>{data.action}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <HelpCircle className="w-4 h-4 mt-1 shrink-0 text-gold" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-0.5">
              Câu hỏi tự vấn
            </div>
            <p className="font-serif italic text-base text-ink">
              “{data.reflectionQuestion}”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
