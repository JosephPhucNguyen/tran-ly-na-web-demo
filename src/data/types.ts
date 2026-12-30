export type CategoryKey = 'vanxuong' | 'tangthu' | 'vandap' | 'tusu' | 'ungdung';

export type DisciplineTag =
  | 'Tarot'
  | 'Kinh Dịch'
  | 'Bát Tự'
  | 'Trạch Nhật'
  | 'Chiêm tinh'
  | 'Chữa lành';

export type LifeTopicTag =
  | 'Hiểu bản thân'
  | 'Ra quyết định'
  | 'Quản trị cảm xúc'
  | 'Nhịp điệu thời vận';

export interface CategoryMeta {
  key: CategoryKey;
  title: string;
  subtitle: string;
  mobileSubtitle: string;
  accentHex: string;
  badgeClass: string;
  borderClass: string;
  textClass: string;
  image: string;
  sectionId: string;
}

export interface ActionableBoxData {
  perspective: string;
  action: string;
  reflectionQuestion: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: CategoryKey;
  discipline: DisciplineTag;
  lifeTopic: LifeTopicTag;
  readTime: string;
  publishedAt: string;
  image: string;
  featured?: boolean;
  paragraphs: string[];
  actionableBox: ActionableBoxData;
}

export interface BookReview {
  id: string;
  title: string;
  author: string;
  discipline: DisciplineTag;
  year: string;
  rating: number;
  summary: string;
  keyTakeaway: string;
  highlightQuote: string;
}

export interface QaItem {
  id: string;
  question: string;
  answer: string;
  discipline: 'Tarot' | 'Kinh Dịch' | 'Bát Tự' | 'Chữa lành';
  lifeTopic: LifeTopicTag;
}

export interface CredentialItem {
  id: string;
  year: string;
  title: string;
  institution: string;
  tradition: 'Phương Đông' | 'Phương Tây' | 'Chữa lành';
  note: string;
}

export interface GlossaryEntry {
  term: string;
  origin: 'Phương Đông' | 'Phương Tây' | 'Tâm lý & Chữa lành';
  shortDef: string;
}

export interface TarotCard {
  number: number;
  roman: string;
  nameEn: string;
  nameVi: string;
  element: 'Lửa' | 'Nước' | 'Khí' | 'Đất';
  keywords: string[];
  uprightMeaning: string;
  reversedMeaning: string;
  practicalAdvice: string;
  reflectionPrompt: string;
}
