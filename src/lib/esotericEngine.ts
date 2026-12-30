import { MAJOR_ARCANA } from '../data/tarotDeck';
import type { TarotCard } from '../data/types';

export type FiveElement = 'Mộc' | 'Hỏa' | 'Thổ' | 'Kim' | 'Thủy';

export const HEAVENLY_STEMS = [
  { name: 'Giáp', element: 'Mộc' as FiveElement, polarity: 'Dương' },
  { name: 'Ất', element: 'Mộc' as FiveElement, polarity: 'Âm' },
  { name: 'Bính', element: 'Hỏa' as FiveElement, polarity: 'Dương' },
  { name: 'Đinh', element: 'Hỏa' as FiveElement, polarity: 'Âm' },
  { name: 'Mậu', element: 'Thổ' as FiveElement, polarity: 'Dương' },
  { name: 'Kỷ', element: 'Thổ' as FiveElement, polarity: 'Âm' },
  { name: 'Canh', element: 'Kim' as FiveElement, polarity: 'Dương' },
  { name: 'Tân', element: 'Kim' as FiveElement, polarity: 'Âm' },
  { name: 'Nhâm', element: 'Thủy' as FiveElement, polarity: 'Dương' },
  { name: 'Quý', element: 'Thủy' as FiveElement, polarity: 'Âm' },
];

export const EARTHLY_BRANCHES = [
  { name: 'Tý', element: 'Thủy' as FiveElement, hourRange: '23:00 – 01:00' },
  { name: 'Sửu', element: 'Thổ' as FiveElement, hourRange: '01:00 – 03:00' },
  { name: 'Dần', element: 'Mộc' as FiveElement, hourRange: '03:00 – 05:00' },
  { name: 'Mão', element: 'Mộc' as FiveElement, hourRange: '05:00 – 07:00' },
  { name: 'Thìn', element: 'Thổ' as FiveElement, hourRange: '07:00 – 09:00' },
  { name: 'Tỵ', element: 'Hỏa' as FiveElement, hourRange: '09:00 – 11:00' },
  { name: 'Ngọ', element: 'Hỏa' as FiveElement, hourRange: '11:00 – 13:00' },
  { name: 'Mùi', element: 'Thổ' as FiveElement, hourRange: '13:00 – 15:00' },
  { name: 'Thân', element: 'Kim' as FiveElement, hourRange: '15:00 – 17:00' },
  { name: 'Dậu', element: 'Kim' as FiveElement, hourRange: '17:00 – 19:00' },
  { name: 'Tuất', element: 'Thổ' as FiveElement, hourRange: '19:00 – 21:00' },
  { name: 'Hợi', element: 'Thủy' as FiveElement, hourRange: '21:00 – 23:00' },
];

const TWELVE_OFFICERS = [
  {
    name: 'Trực Kiến',
    energy: 'Khí Khởi Sinh',
    goodFor: ['Khởi động dự án mới', 'Lập kế hoạch dài hạn', 'Gặp gỡ đối tác'],
    avoidFor: ['Chấm dứt cam kết vội vàng', 'Đào xới hoặc phá dỡ'],
    advice: 'Ngày mang sinh khí mở đầu, phù hợp đặt viên gạch đầu tiên cho mục tiêu rõ ràng.',
  },
  {
    name: 'Trực Trừ',
    energy: 'Khí Thanh Lọc',
    goodFor: ['Dọn dẹp không gian', 'Khép lại thói quen cũ', 'Chăm sóc sức khỏe'],
    avoidFor: ['Ký kết mở rộng quy mô lớn', 'Ra mắt sản phẩm mới'],
    advice: 'Rất tốt để gạn lọc những điều dư thừa, trả lại sự thông thoáng cho tâm trí và công việc.',
  },
  {
    name: 'Trực Mãn',
    energy: 'Khí Sung Mãn',
    goodFor: ['Khai trương, ký kết', 'Tổng kết thành quả', 'Gắn kết đội nhóm'],
    avoidFor: ['Tranh luận hơn thua', 'Đưa ra quyết định khi đang quá hưng phấn'],
    advice: 'Năng lượng dồi dào và thuận lợi cho hợp tác, hãy giữ lòng khiêm nhường để kết quả bền lâu.',
  },
  {
    name: 'Trực Bình',
    energy: 'Khí Trung Hòa',
    goodFor: ['Đàm phán ôn hòa', 'Học tập, nghiên cứu', 'Sắp xếp tài chính cá nhân'],
    avoidFor: ['Mạo hiểm đầu tư ngắn hạn', 'Thay đổi đột ngột không chuẩn bị'],
    advice: 'Nhịp ngày êm dịu, thích hợp duy trì đều đặn các việc cốt lõi và cân bằng cảm xúc.',
  },
  {
    name: 'Trực Định',
    energy: 'Khí Ổn Định',
    goodFor: ['Ký hợp đồng dài hạn', 'Cam kết học tập', 'Thiết lập quy trình chuẩn'],
    avoidFor: ['Kiện tụng, đối đầu', 'Thay đổi kế hoạch vào phút chót'],
    advice: 'Thích hợp cho những việc cần sự bền bỉ và chắc chắn, tránh dao động theo ý kiến đám đông.',
  },
  {
    name: 'Trực Chấp',
    energy: 'Khí Nắm Giữ',
    goodFor: ['Thu hồi công việc tồn đọng', 'Xây dựng nền móng', 'Lưu trữ tư liệu'],
    avoidFor: ['Xuất hành đi xa gấp gáp', 'Chi tiêu cảm tính'],
    advice: 'Nên tập trung củng cố nội lực và hoàn thiện phần việc đang làm dở.',
  },
  {
    name: 'Trực Phá',
    energy: 'Khí Đột Phá / Chuyển Dịch',
    goodFor: ['Phá bỏ lối mòn cũ', 'Kiểm tra lỗ hổng hệ thống', 'Sửa chữa'],
    avoidFor: ['Khai trương trọng đại', 'Ký kết thỏa thuận cần sự êm ả'],
    advice: 'Ngày dễ lộ ra điểm yếu tiềm ẩn; hãy coi đó là cơ hội sửa sai thay vì căng thẳng.',
  },
  {
    name: 'Trực Nguy',
    energy: 'Khí Thận Trọng',
    goodFor: ['Chiêm nghiệm, đọc sách', 'Rà soát rủi ro', 'Thiền định tĩnh tâm'],
    avoidFor: ['Quyết định vội vàng', 'Mạo hiểm tài chính'],
    advice: 'Chậm lại một nhịp để quan sát kỹ dữ kiện sẽ giúp bạn tránh được sai sót không đáng có.',
  },
  {
    name: 'Trực Thành',
    energy: 'Khí Thành Tựu',
    goodFor: ['Hoàn tất dự án', 'Ký kết hợp tác', 'Ra mắt công việc tâm huyết'],
    avoidFor: ['Tranh chấp lời qua tiếng lại', 'Bỏ dở giữa chừng'],
    advice: 'Một trong những ngày thuận khí nhất để chốt hạ các việc đã chuẩn bị kỹ lưỡng.',
  },
  {
    name: 'Trực Thu',
    energy: 'Khí Thu Hoạch',
    goodFor: ['Nghiệm thu kết quả', 'Tích lũy tri thức', 'Đóng gói báo cáo'],
    avoidFor: ['Mở thêm quá nhiều đầu việc mới', 'Đi xa thiếu kế hoạch'],
    advice: 'Thu gọn lại các đầu mối và ghi nhận thành quả bạn đã tạo ra trong chặng vừa qua.',
  },
  {
    name: 'Trực Khai',
    energy: 'Khí Khai Mở',
    goodFor: ['Khởi sự công việc mới', 'Kết nối mối quan hệ', 'Bắt đầu khóa học'],
    avoidFor: ['Giữ kín khúc mắc không chịu trao đổi', 'Trì hoãn cơ hội tốt'],
    advice: 'Khí vận rộng mở và sáng tỏ, rất thích hợp để chủ động bước ra kết nối và khởi động.',
  },
  {
    name: 'Trực Bế',
    energy: 'Khí Khép Kín & Dưỡng Sức',
    goodFor: ['Nghỉ ngơi hồi phục', 'Viết nhật ký tự vấn', 'Bảo toàn năng lượng'],
    avoidFor: ['Khai trương lớn', 'Tranh luận căng thẳng'],
    advice: 'Hãy xem hôm nay như một khoảng nghỉ cần thiết để nạp lại sinh lực cho chu kỳ mới.',
  },
];

export interface DrawnTarotCard {
  card: TarotCard;
  reversed: boolean;
  positionLabel: string;
}

export function drawTarotCards(count: 1 | 3): DrawnTarotCard[] {
  const pool = [...MAJOR_ARCANA];
  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const labels =
    count === 1 ? ['Thông điệp ngày mới'] : ['Tình huống hiện tại', 'Cốt lõi ẩn sâu', 'Hướng đi gợi mở'];

  return pool.slice(0, count).map((card, idx) => ({
    card,
    reversed: Math.random() < 0.25,
    positionLabel: labels[idx],
  }));
}

export function gregorianToJDN(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

export function parseDateString(dateStr: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const check = new Date(year, month - 1, day);
  if (
    check.getFullYear() !== year ||
    check.getMonth() !== month - 1 ||
    check.getDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function getDayCanChi(year: number, month: number, day: number) {
  const jdn = gregorianToJDN(year, month, day);
  const stemIndex = ((jdn + 9) % 10 + 10) % 10;
  const branchIndex = ((jdn + 1) % 12 + 12) % 12;
  return {
    jdn,
    stemIndex,
    branchIndex,
    stem: HEAVENLY_STEMS[stemIndex],
    branch: EARTHLY_BRANCHES[branchIndex],
    label: `${HEAVENLY_STEMS[stemIndex].name} ${EARTHLY_BRANCHES[branchIndex].name}`,
  };
}

export interface TrachNhatResult {
  dateFormatted: string;
  dayCanChi: string;
  element: FiveElement;
  officerName: string;
  energyLabel: string;
  goodFor: string[];
  avoidFor: string[];
  advice: string;
}

export function analyzeTrachNhat(dateStr: string): TrachNhatResult | null {
  const parsed = parseDateString(dateStr);
  if (!parsed) return null;
  const { year, month, day } = parsed;
  const dayCC = getDayCanChi(year, month, day);
  // Month branch approximation (Solar month: Feb=Dần(2) ... Jan=Sửu(1))
  const monthBranchIdx = month === 1 ? 1 : (month % 12);
  const officerIdx = ((dayCC.branchIndex - monthBranchIdx) % 12 + 12) % 12;
  const officer = TWELVE_OFFICERS[officerIdx];

  return {
    dateFormatted: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`,
    dayCanChi: dayCC.label,
    element: dayCC.stem.element,
    officerName: officer.name,
    energyLabel: officer.energy,
    goodFor: officer.goodFor,
    avoidFor: officer.avoidFor,
    advice: officer.advice,
  };
}

export interface Pillar {
  title: string;
  stem: (typeof HEAVENLY_STEMS)[number];
  branch: (typeof EARTHLY_BRANCHES)[number];
}

export interface BatTuResult {
  pillars: Pillar[];
  dayMaster: {
    name: string;
    element: FiveElement;
    polarity: string;
    description: string;
  };
  elementCounts: Record<FiveElement, number>;
  dominant: FiveElement;
  lacking: FiveElement;
  balanceAdvice: string;
}

const DAY_MASTER_DESC: Record<FiveElement, string> = {
  Mộc: 'Khí chất sinh trưởng, giàu lòng nhân ái, tư duy linh hoạt và thích mở rộng tầm nhìn.',
  Hỏa: 'Khí chất ấm áp, nhiệt huyết, truyền cảm hứng mạnh mẽ và nhạy bén với ý tưởng mới.',
  Thổ: 'Khí chất trầm ổn, đáng tin cậy, giỏi xây dựng nền móng và giữ nhịp bền vững.',
  Kim: 'Khí chất sắc sảo, minh bạch, coi trọng nguyên tắc, ranh giới và tính chuẩn mực.',
  Thủy: 'Khí chất sâu lắng, trực giác nhạy bén, giàu trí tuệ và thích nghi khéo léo.',
};

const ELEMENT_BALANCE_TIPS: Record<FiveElement, string> = {
  Mộc: 'Bổ trợ hành Mộc bằng không gian nhiều cây xanh, ánh sáng buổi sớm, đọc sách mở mang và đi bộ ngoài thiên nhiên.',
  Hỏa: 'Bổ trợ hành Hỏa bằng vận động nhẹ toát mồ hôi, ánh đèn ấm, giao tiếp chia sẻ chân thành và giữ nhịp sống giàu sinh khí.',
  Thổ: 'Bổ trợ hành Thổ bằng lịch sinh hoạt đều đặn, viết kế hoạch rõ ràng trên giấy, ẩm thực ấm bụng và dành thời gian kết nối đất trời.',
  Kim: 'Bổ trợ hành Kim bằng việc sắp xếp tối giản không gian làm việc, rèn kỷ luật thời gian và luyện hơi thở sâu tĩnh tại.',
  Thủy: 'Bổ trợ hành Thủy bằng khoảng lặng chiêm nghiệm cuối ngày, uống đủ nước ấm, nghe nhạc dịu nhẹ và nuôi dưỡng trực giác.',
};

export function analyzeBatTu(dateStr: string, hourBranchIndex: number): BatTuResult | null {
  const parsed = parseDateString(dateStr);
  if (!parsed) return null;
  const { year, month, day } = parsed;
  const safeHourIdx = ((hourBranchIndex % 12) + 12) % 12;

  // Year pillar
  const yearStemIdx = ((year - 4) % 10 + 10) % 10;
  const yearBranchIdx = ((year - 4) % 12 + 12) % 12;

  // Month pillar (Five Tigers rule from Year Stem)
  const monthBranchIdx = month === 1 ? 1 : (month % 12);
  const monthOffsetFromDan = ((monthBranchIdx - 2) % 12 + 12) % 12;
  const firstMonthStem = ((yearStemIdx % 5) * 2 + 2) % 10;
  const monthStemIdx = (firstMonthStem + monthOffsetFromDan) % 10;

  // Day pillar (JDN)
  const dayCC = getDayCanChi(year, month, day);

  // Hour pillar (Five Rats rule from Day Stem)
  const firstHourStem = ((dayCC.stemIndex % 5) * 2) % 10;
  const hourStemIdx = (firstHourStem + safeHourIdx) % 10;

  const pillars: Pillar[] = [
    { title: 'Trụ Năm', stem: HEAVENLY_STEMS[yearStemIdx], branch: EARTHLY_BRANCHES[yearBranchIdx] },
    { title: 'Trụ Tháng', stem: HEAVENLY_STEMS[monthStemIdx], branch: EARTHLY_BRANCHES[monthBranchIdx] },
    { title: 'Trụ Ngày', stem: dayCC.stem, branch: dayCC.branch },
    { title: 'Trụ Giờ', stem: HEAVENLY_STEMS[hourStemIdx], branch: EARTHLY_BRANCHES[safeHourIdx] },
  ];

  const elementCounts: Record<FiveElement, number> = {
    Mộc: 0,
    Hỏa: 0,
    Thổ: 0,
    Kim: 0,
    Thủy: 0,
  };

  for (const p of pillars) {
    elementCounts[p.stem.element] += 1;
    elementCounts[p.branch.element] += 1;
  }

  const elements: FiveElement[] = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
  let dominant: FiveElement = 'Mộc';
  let lacking: FiveElement = 'Mộc';
  for (const el of elements) {
    if (elementCounts[el] > elementCounts[dominant]) dominant = el;
    if (elementCounts[el] < elementCounts[lacking]) lacking = el;
  }

  return {
    pillars,
    dayMaster: {
      name: dayCC.stem.name,
      element: dayCC.stem.element,
      polarity: dayCC.stem.polarity,
      description: DAY_MASTER_DESC[dayCC.stem.element],
    },
    elementCounts,
    dominant,
    lacking,
    balanceAdvice: ELEMENT_BALANCE_TIPS[lacking],
  };
}

const MAJOR_STARS = [
  { name: 'Tử Vi', theme: 'Định hướng & Bản lĩnh dẫn dắt', note: 'Thích hợp vai trò kiến tạo trật tự, giữ chữ tín và tầm nhìn dài hạn.' },
  { name: 'Thiên Cơ', theme: 'Trí tuệ & Khả năng hoạch định', note: 'Nhạy bén phân tích, giỏi kết nối ý tưởng và tìm lối ra linh hoạt.' },
  { name: 'Thái Dương', theme: 'Minh bạch & Tinh thần phụng sự', note: 'Tỏa sáng khi công việc mang lại giá trị rõ ràng cho cộng đồng.' },
  { name: 'Vũ Khúc', theme: 'Thực tiễn & Quản trị tài lực', note: 'Quyết đoán, trọng hiệu quả và có năng lực biến kế hoạch thành kết quả cụ thể.' },
  { name: 'Thiên Đồng', theme: 'Hòa khí & Nuôi dưỡng tâm hồn', note: 'Dễ lan tỏa sự ấm áp, hợp với công việc sáng tạo, giáo dục và chữa lành.' },
  { name: 'Thiên Phủ', theme: 'Tích lũy & Bảo toàn nền tảng', note: 'Điềm đạm, vững chãi, giỏi quản lý nguồn lực và xây dựng sự ổn định.' },
  { name: 'Thái Âm', theme: 'Tinh tế & Chiều sâu nội tâm', note: 'Giàu cảm thụ nghệ thuật, trực giác sắc và tinh thần chăm chút tỉ mỉ.' },
  { name: 'Thiên Lương', theme: 'Điềm tĩnh & Chỗ dựa tri thức', note: 'Có khí chất học giả, phù hợp tư vấn, nghiên cứu và dẫn dắt người khác.' },
];

export interface TuViDemoResult {
  fullName: string;
  menhPalace: string;
  mainStar: (typeof MAJOR_STARS)[number];
  cuc: string;
  palaces: {
    name: string;
    focus: string;
    insight: string;
  }[];
}

export function analyzeTuViDemo(
  fullName: string,
  dateStr: string,
  hourBranchIndex: number,
): TuViDemoResult | null {
  const parsed = parseDateString(dateStr);
  if (!parsed) return null;
  const { year, month, day } = parsed;
  const safeHour = ((hourBranchIndex % 12) + 12) % 12;

  // Classic Menh Palace index: start at Dan(2), forward (month - 1), backward hour
  const menhIdx = ((2 + (month - 1) - safeHour) % 12 + 12) % 12;
  const starIdx = ((year + month + day + safeHour) % MAJOR_STARS.length + MAJOR_STARS.length) % MAJOR_STARS.length;
  const cucs = ['Thủy Nhị Cục', 'Mộc Tam Cục', 'Kim Tứ Cục', 'Thổ Ngũ Cục', 'Hỏa Lục Cục'];
  const cuc = cucs[(year + menhIdx) % cucs.length];
  const mainStar = MAJOR_STARS[starIdx];

  return {
    fullName: fullName.trim() || 'Người hữu duyên',
    menhPalace: `Cung ${EARTHLY_BRANCHES[menhIdx].name}`,
    mainStar,
    cuc,
    palaces: [
      {
        name: 'Cung Mệnh',
        focus: mainStar.name,
        insight: mainStar.note,
      },
      {
        name: 'Cung Quan Lộc',
        focus: 'Nhịp phát triển sự nghiệp',
        insight:
          'Ưu tiên xây dựng chiều sâu chuyên môn trước khi mở rộng quy mô; sự bền bỉ tạo ra uy tín lâu dài.',
      },
      {
        name: 'Cung Tài Bạch',
        focus: 'Cách vận hành tài lực',
        insight:
          'Dòng tài chính hanh thông nhất khi gắn với giá trị tri thức thực chất và kế hoạch dự phòng minh bạch.',
      },
      {
        name: 'Cung Thiên Di',
        focus: 'Tương tác với thế giới',
        insight:
          'Ra ngoài giữ phong thái điềm đạm, lắng nghe kỹ bối cảnh sẽ dễ gặp người đồng hành đáng tin cậy.',
      },
    ],
  };
}
