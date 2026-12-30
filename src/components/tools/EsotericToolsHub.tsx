import { useState } from 'react';
import {
  CalendarDays,
  Compass,
  Layers,
  RefreshCw,
  Scale,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type { QuickToolId } from '../home/EditorialMagazine';
import {
  analyzeBatTu,
  analyzeTrachNhat,
  analyzeTuViDemo,
  drawTarotCards,
  EARTHLY_BRANCHES,
  type DrawnTarotCard,
  type FiveElement,
} from '../../lib/esotericEngine';

interface EsotericToolsHubProps {
  activeTab: QuickToolId;
  onTabChange: (tab: QuickToolId) => void;
}

const TABS: { id: QuickToolId; label: string; shortDesc: string; icon: typeof Layers }[] = [
  { id: 'tarot', label: 'Bài Tarot Thông Điệp', shortDesc: '22 lá Major Arcana', icon: Layers },
  { id: 'trachnhat', label: 'Xem Ngày Tốt Xấu', shortDesc: 'Trạch Nhật & Can Chi', icon: CalendarDays },
  { id: 'battu', label: 'Bát Tự Cân Bằng', shortDesc: 'Tứ Trụ & Ngũ Hành', icon: Scale },
  { id: 'tuvi', label: 'Lập Lá Số Tử Vi', shortDesc: 'Bản mô phỏng nhanh', icon: Compass },
];

const ELEMENT_COLORS: Record<FiveElement, string> = {
  Mộc: '#4A6B5D',
  Hỏa: '#9E3B33',
  Thổ: '#B8860B',
  Kim: '#5C5952',
  Thủy: '#1E3A5F',
};

function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function EsotericToolsHub({ activeTab, onTabChange }: EsotericToolsHubProps) {
  // Tarot state
  const [tarotMode, setTarotMode] = useState<1 | 3>(1);
  const [tarotQuestion, setTarotQuestion] = useState('');
  const [drawnCards, setDrawnCards] = useState<DrawnTarotCard[]>(() => drawTarotCards(1));

  // Trach Nhat state
  const [trachDate, setTrachDate] = useState<string>(todayIso);

  // Bat Tu state
  const [batTuDate, setBatTuDate] = useState<string>('1995-08-15');
  const [batTuHour, setBatTuHour] = useState<number>(5); // Ty (09:00-11:00)

  // Tu Vi state
  const [tuViName, setTuViName] = useState<string>('');
  const [tuViDate, setTuViDate] = useState<string>('1995-08-15');
  const [tuViHour, setTuViHour] = useState<number>(5);

  const trachResult = analyzeTrachNhat(trachDate);
  const batTuResult = analyzeBatTu(batTuDate, batTuHour);
  const tuViResult = analyzeTuViDemo(tuViName, tuViDate, tuViHour);

  const handleDrawTarot = (mode: 1 | 3 = tarotMode) => {
    setTarotMode(mode);
    setDrawnCards(drawTarotCards(mode));
  };

  return (
    <section id="ung-dung" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-24">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ungdung">
          Ứng Dụng · Công cụ Huyền học Tương tác
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mt-1">
          Trải Nghiệm Tra Cứu & Soi Chiếu Nhanh
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Kết hợp giao diện tối giản hiện đại với hệ thống biểu tượng cổ học, trả về kết quả
          rõ ràng để ứng dụng ngay vào đời sống.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6" role="tablist">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-ungdung text-paper border-ungdung shadow-sm'
                  : 'bg-card text-ink border-gold-line hover:border-ungdung/50'
              }`}
            >
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  active ? 'bg-paper/15 text-paper' : 'bg-warm text-ungdung'
                }`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-semibold truncate">{tab.label}</div>
                <div
                  className={`text-[11px] truncate ${
                    active ? 'text-paper/80' : 'text-ink-muted'
                  }`}
                >
                  {tab.shortDesc}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tool Panel Container */}
      <div className="rounded-2xl bg-card border border-gold p-1.5 shadow-sm">
        <div className="rounded-[13px] border border-gold-line/80 bg-paper/60 p-5 sm:p-7">
          {/* 1. TAROT TOOL */}
          {activeTab === 'tarot' && (
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-gold-line/70">
                <div className="flex-1 max-w-xl">
                  <label
                    htmlFor="tarot-question"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Đặt ý niệm hoặc câu hỏi tự vấn (không bắt buộc)
                  </label>
                  <input
                    id="tarot-question"
                    type="text"
                    value={tarotQuestion}
                    onChange={(e) => setTarotQuestion(e.target.value)}
                    placeholder="Ví dụ: Tôi cần nhìn rõ điều gì nhất trong công việc tuần này?"
                    className="w-full px-4 py-2.5 rounded-lg bg-card border border-gold-line text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-ungdung"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDrawTarot(1)}
                    className={`px-4 py-2.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      tarotMode === 1
                        ? 'bg-ungdung text-paper border-ungdung'
                        : 'bg-card text-ink border-gold-line hover:border-ungdung'
                    }`}
                  >
                    Rút 1 lá (Ngày mới)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDrawTarot(3)}
                    className={`px-4 py-2.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      tarotMode === 3
                        ? 'bg-ungdung text-paper border-ungdung'
                        : 'bg-card text-ink border-gold-line hover:border-ungdung'
                    }`}
                  >
                    Trải 3 lá (Chiều sâu)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDrawTarot(tarotMode)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-cinnabar hover:bg-ungdung text-paper text-xs font-medium transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Xáo & Rút mới</span>
                  </button>
                </div>
              </div>

              <div
                className={`mt-6 grid gap-5 ${
                  drawnCards.length === 1
                    ? 'grid-cols-1 max-w-2xl mx-auto'
                    : 'grid-cols-1 md:grid-cols-3'
                }`}
              >
                {drawnCards.map((item) => (
                  <div
                    key={`${item.card.number}-${item.positionLabel}`}
                    className="rounded-xl bg-card border border-gold p-5 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-ink-muted">
                        <span>{item.positionLabel}</span>
                        <span className="px-2 py-0.5 rounded bg-warm border border-gold-line text-ink">
                          {item.reversed ? 'Chiều ngược' : 'Chiều xuôi'}
                        </span>
                      </div>

                      <div className="mt-4 text-center py-4 px-3 rounded-lg bg-warm/70 border border-gold-line/80">
                        <div className="font-serif text-xs tracking-[0.25em] text-gold font-semibold">
                          MAJOR ARCANA · {item.card.roman}
                        </div>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-cinnabar">
                          {item.card.nameEn}
                        </h3>
                        <p className="font-serif italic text-base text-ink/85">
                          {item.card.nameVi} · Nguyên tố {item.card.element}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.card.keywords.map((kw) => (
                          <span
                            key={kw}
                            className="text-[11px] px-2 py-0.5 rounded-full bg-ungdung/8 text-ungdung border border-ungdung/20"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-ink/90">
                        {item.reversed ? item.card.reversedMeaning : item.card.uprightMeaning}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-gold-line/70 space-y-2 text-xs">
                      <p className="text-ink-muted">
                        <strong className="text-ink">Gợi ý hành động:</strong>{' '}
                        {item.card.practicalAdvice}
                      </p>
                      <p className="font-serif italic text-sm text-tusu">
                        “{item.card.reflectionPrompt}”
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. TRACH NHAT TOOL */}
          {activeTab === 'trachnhat' && (
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 pb-6 border-b border-gold-line/70">
                <div className="flex-1">
                  <label
                    htmlFor="trach-nhat-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Chọn ngày dương lịch cần tra cứu
                  </label>
                  <input
                    id="trach-nhat-date"
                    type="date"
                    value={trachDate}
                    onChange={(e) => setTrachDate(e.target.value)}
                    className="w-full sm:w-64 px-4 py-2.5 rounded-lg bg-card border border-gold-line text-sm text-ink focus:outline-none focus:border-ungdung"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setTrachDate(todayIso())}
                  className="px-4 py-2.5 rounded-full bg-warm hover:bg-gold/20 border border-gold-line text-xs font-medium text-ink cursor-pointer"
                >
                  Xem hôm nay
                </button>
              </div>

              {trachResult ? (
                <div className="mt-6 space-y-5">
                  <div className="rounded-xl bg-card border border-gold p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-ink-muted">
                        Ngày dương lịch {trachResult.dateFormatted}
                      </div>
                      <h3 className="font-serif text-3xl font-semibold text-cinnabar mt-1">
                        Ngày {trachResult.dayCanChi} · {trachResult.officerName}
                      </h3>
                      <p className="text-xs text-ink-muted mt-1">
                        Hành ngày: <strong className="text-ink">{trachResult.element}</strong> ·{' '}
                        Trạng thái: <strong className="text-ink">{trachResult.energyLabel}</strong>
                      </p>
                    </div>
                    <span
                      className="self-start sm:self-center px-3.5 py-1.5 rounded-full text-xs font-semibold text-paper"
                      style={{ backgroundColor: ELEMENT_COLORS[trachResult.element] }}
                    >
                      Hành {trachResult.element}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-card border border-tusu/35 p-5">
                      <div className="flex items-center gap-2 text-tusu font-serif text-lg font-semibold mb-2.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Việc thuận khí nên làm</span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-ink/90 list-disc list-inside">
                        {trachResult.goodFor.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-card border border-ungdung/35 p-5">
                      <div className="flex items-center gap-2 text-ungdung font-serif text-lg font-semibold mb-2.5">
                        <AlertCircle className="w-4 h-4" />
                        <span>Việc nên tiết chế</span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-ink/90 list-disc list-inside">
                        {trachResult.avoidFor.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-xl bg-warm/80 border border-gold-line p-4 text-sm text-ink leading-relaxed">
                    <strong className="font-serif text-base text-cinnabar">Lời khuyên ứng dụng:</strong>{' '}
                    {trachResult.advice}
                  </div>
                </div>
              ) : (
                <p className="mt-6 text-sm text-ungdung">
                  Vui lòng chọn ngày hợp lệ trong giai đoạn 1900 – 2100.
                </p>
              )}
            </div>
          )}

          {/* 3. BAT TU CAN BANG TOOL */}
          {activeTab === 'battu' && (
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-gold-line/70">
                <div>
                  <label
                    htmlFor="battu-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Ngày sinh (Dương lịch)
                  </label>
                  <input
                    id="battu-date"
                    type="date"
                    value={batTuDate}
                    onChange={(e) => setBatTuDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-card border border-gold-line text-sm text-ink focus:outline-none focus:border-ungdung"
                  />
                </div>
                <div>
                  <label
                    htmlFor="battu-hour"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Khung giờ sinh
                  </label>
                  <select
                    id="battu-hour"
                    value={batTuHour}
                    onChange={(e) => setBatTuHour(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-lg bg-card border border-gold-line text-sm text-ink focus:outline-none focus:border-ungdung"
                  >
                    {EARTHLY_BRANCHES.map((b, idx) => (
                      <option key={b.name} value={idx}>
                        Giờ {b.name} ({b.hourRange})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {batTuResult ? (
                <div className="mt-6 space-y-6">
                  {/* Four Pillars */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {batTuResult.pillars.map((p) => (
                      <div
                        key={p.title}
                        className="rounded-xl bg-card border border-gold-line p-4 text-center"
                      >
                        <div className="text-[11px] uppercase tracking-wider text-ink-muted">
                          {p.title}
                        </div>
                        <div
                          className="mt-2 font-serif text-2xl font-semibold"
                          style={{ color: ELEMENT_COLORS[p.stem.element] }}
                        >
                          {p.stem.name}
                        </div>
                        <div className="text-[11px] text-ink-muted">{p.stem.element}</div>
                        <div className="my-2 h-px bg-gold-line/60" />
                        <div
                          className="font-serif text-2xl font-semibold"
                          style={{ color: ELEMENT_COLORS[p.branch.element] }}
                        >
                          {p.branch.name}
                        </div>
                        <div className="text-[11px] text-ink-muted">{p.branch.element}</div>
                      </div>
                    ))}
                  </div>

                  {/* Five Elements Chart + Day Master */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    <div className="md:col-span-7 rounded-xl bg-card border border-gold-line p-5">
                      <h3 className="font-serif text-xl font-semibold text-ink mb-4">
                        Tỷ Lệ Phân Bổ Ngũ Hành (8 Chữ Tứ Trụ)
                      </h3>
                      <div className="space-y-3">
                        {(['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'] as FiveElement[]).map((el) => {
                          const count = batTuResult.elementCounts[el];
                          const pct = Math.round((count / 8) * 100);
                          return (
                            <div key={el}>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="font-medium text-ink">Hành {el}</span>
                                <span className="text-ink-muted">
                                  {count}/8 ({pct}%)
                                </span>
                              </div>
                              <div className="h-2.5 rounded-full bg-warm overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-500"
                                  style={{
                                    width: `${Math.max(pct, count > 0 ? 12 : 3)}%`,
                                    backgroundColor: ELEMENT_COLORS[el],
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="md:col-span-5 rounded-xl bg-warm/75 border border-gold p-5 flex flex-col justify-between">
                      <div>
                        <div className="text-xs uppercase tracking-wider text-ink-muted">
                          Nhật Chủ (Bản ngã cốt lõi)
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-cinnabar mt-1">
                          {batTuResult.dayMaster.name} ({batTuResult.dayMaster.polarity}{' '}
                          {batTuResult.dayMaster.element})
                        </h3>
                        <p className="mt-2.5 text-sm text-ink/90 leading-relaxed">
                          {batTuResult.dayMaster.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-gold-line text-xs leading-relaxed text-ink">
                        <div className="mb-1">
                          <span className="text-ink-muted">Hành vượng:</span>{' '}
                          <strong>{batTuResult.dominant}</strong> ·{' '}
                          <span className="text-ink-muted">Hành nên bổ trợ:</span>{' '}
                          <strong className="text-ungdung">{batTuResult.lacking}</strong>
                        </div>
                        <p className="text-ink-muted">{batTuResult.balanceAdvice}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-6 text-sm text-ungdung">Vui lòng nhập ngày sinh hợp lệ.</p>
              )}
            </div>
          )}

          {/* 4. TU VI DEMO TOOL */}
          {activeTab === 'tuvi' && (
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-gold-line/70">
                <div>
                  <label
                    htmlFor="tuvi-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Họ tên (tùy chọn)
                  </label>
                  <input
                    id="tuvi-name"
                    type="text"
                    value={tuViName}
                    onChange={(e) => setTuViName(e.target.value)}
                    placeholder="Nguyễn An Nhiên"
                    className="w-full px-4 py-2.5 rounded-lg bg-card border border-gold-line text-sm text-ink focus:outline-none focus:border-ungdung"
                  />
                </div>
                <div>
                  <label
                    htmlFor="tuvi-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Ngày sinh (Dương lịch)
                  </label>
                  <input
                    id="tuvi-date"
                    type="date"
                    value={tuViDate}
                    onChange={(e) => setTuViDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-card border border-gold-line text-sm text-ink focus:outline-none focus:border-ungdung"
                  />
                </div>
                <div>
                  <label
                    htmlFor="tuvi-hour"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Giờ sinh
                  </label>
                  <select
                    id="tuvi-hour"
                    value={tuViHour}
                    onChange={(e) => setTuViHour(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-lg bg-card border border-gold-line text-sm text-ink focus:outline-none focus:border-ungdung"
                  >
                    {EARTHLY_BRANCHES.map((b, idx) => (
                      <option key={b.name} value={idx}>
                        Giờ {b.name} ({b.hourRange})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {tuViResult ? (
                <div className="mt-6 space-y-5">
                  <div className="rounded-xl bg-card border border-gold p-5 text-center">
                    <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-vanxuong font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-gold" />
                      <span>Bản Phác Thảo Lá Số Tham Khảo</span>
                    </div>
                    <h3 className="font-serif text-3xl font-semibold text-cinnabar mt-1.5">
                      {tuViResult.fullName}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      An Mệnh tại <strong className="text-ink">{tuViResult.menhPalace}</strong> ·{' '}
                      <strong className="text-ink">{tuViResult.cuc}</strong> · Chính tinh chủ đạo:{' '}
                      <strong className="text-vanxuong">{tuViResult.mainStar.name}</strong> (
                      {tuViResult.mainStar.theme})
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {tuViResult.palaces.map((palace) => (
                      <div
                        key={palace.name}
                        className="rounded-xl bg-card border border-gold-line p-5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-serif text-xl font-semibold text-vanxuong">
                            {palace.name}
                          </h4>
                          <span className="text-[11px] px-2 py-0.5 rounded bg-warm text-ink-muted border border-gold-line">
                            {palace.focus}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm text-ink/88 leading-relaxed">
                          {palace.insight}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-center text-ink-muted italic">
                    * Lưu ý: Công cụ demo giúp bạn làm quen với cấu trúc cung vị và khí chất
                    tổng quan; không thay thế phiên lập lá số âm lịch chuẩn xác và luận giải
                    chuyên sâu.
                  </p>
                </div>
              ) : (
                <p className="mt-6 text-sm text-ungdung">Vui lòng nhập ngày sinh hợp lệ.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
