export type ThemeMode = 'dark' | 'light';
export type Currency = 'BDT' | 'USD';

export type WorldId = 'art' | 'graphics' | 'studio' | 'cinema' | '3d' | 'comics' | 'ai';

export type PageRoute =
  | { view: 'home' }
  | { view: 'world'; worldId: Exclude<WorldId, 'ai'> }
  | { view: 'shop' }
  | { view: 'courses' }
  | { view: 'comics'; seriesId?: string }
  | { view: 'account' };

export type InfoModalKey = 'about' | 'contact' | 'privacy' | 'terms' | 'refunds';

export interface WorldMeta {
  id: WorldId;
  label: string;
  title: string;
  description: string;
  longDescription: string;
  accentHex: string;
  hasPreviewImage?: boolean;
  previewImage?: string;
  previewAlt?: string;
  comingSoon?: boolean;
  disciplines: string[];
  leadTime?: string;
  instagramUrl?: string;
  instagramHandle?: string;
}

export interface PortfolioProject {
  id: string;
  worldId: Exclude<WorldId, 'ai'>;
  code: string;
  title: string;
  subtitle: string;
  year: string;
  client: string;
  role: string;
  summary: string;
  deliverables: string[];
  image?: string;
  accentHex: string;
  isFeaturedSlot?: boolean;
}

export type ShopCategory = 'Prints' | 'Assets' | '3D Models' | 'Merch' | 'Courses';

export interface ShopItem {
  id: string;
  worldId: Exclude<WorldId, 'ai'>;
  title: string;
  category: ShopCategory;
  format: 'Physical' | 'Digital';
  priceBdt: number;
  priceUsd: number;
  description: string;
  specs: string;
  shippingNote: string;
  image?: string;
  accentHex: string;
  plateCode: string;
}

export interface CourseItem {
  id: string;
  worldId: Exclude<WorldId, 'ai'>;
  title: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'All Levels';
  duration: string;
  lessonsCount: number;
  priceBdt: number;
  priceUsd: number;
  summary: string;
  accentHex: string;
  syllabus: { title: string; duration: string }[];
}

export interface ComicPage {
  pageNumber: number;
  caption: string;
  narration: string;
  panelTitle: string;
  accentTint: string;
  image?: string;
  isPreview: boolean;
}

export interface ComicSeries {
  id: string;
  title: string;
  chapterLabel: string;
  genre: string;
  status: string;
  pagesCount: number;
  freePreviewPages: number;
  synopsis: string;
  coverImage: string;
  priceBdt: number;
  priceUsd: number;
  pages: ComicPage[];
}

export interface CartItem {
  id: string;
  title: string;
  category: ShopCategory;
  format: 'Physical' | 'Digital';
  priceBdt: number;
  priceUsd: number;
  quantity: number;
  accentHex: string;
  worldId: Exclude<WorldId, 'ai'>;
}

export interface CommissionRequest {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  discipline: 'Graphics' | 'Studio' | '3D' | 'Art';
  budgetLabel: string;
  timeline: string;
  brief: string;
  referenceUrl?: string;
  status: 'Submitted' | 'In Review';
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  currency: Currency;
  subtotalBdt: number;
  subtotalUsd: number;
  shippingBdt: number;
  shippingUsd: number;
  items: CartItem[];
  status: 'Confirmed' | 'Ready to Download';
  region: string;
  bkashTrxId?: string;
}
