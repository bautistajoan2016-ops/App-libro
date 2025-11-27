
export enum BookCategory {
  FICTION = 'Ficción',
  NON_FICTION = 'No Ficción',
  SCI_FI = 'Ciencia Ficción',
  MYSTERY = 'Misterio',
  ROMANCE = 'Romance',
  BUSINESS = 'Negocios',
  SELF_HELP = 'Autoayuda'
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BookNote {
  id: string;
  bookId: string;
  cfi: string; // Context location
  text: string;
  color: 'yellow' | 'green' | 'pink';
  note?: string;
  created: number;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  coverUrl: string;
  category: BookCategory;
  rating: number;
  reviews: Review[];
  publishDate: string;
  content: string; // HTML or Markdown content for reading
  isBestSeller?: boolean;
  includedInSubscription: boolean; // True if subscription users can read for free
}

export interface CartItem extends Book {
  quantity: number;
}

export interface AuthorSettings {
  name: string;
  bio: string;
  photoUrl: string;
  bannerUrl: string;
}

// --- NEW CMS TYPES ---

export type SectionLayout = 'centered' | 'image-left' | 'image-right';

export interface CustomSection {
  id: string;
  title: string;
  content: string;
  isVisible: boolean;
  order: number;
  layout: SectionLayout;
  imageUrl?: string;
}

export interface SiteConfig {
  general: {
    brandName: string;
    footerText: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    ctaText: string;
    overlayOpacity: number;
    backgroundImage?: string;
  };
  theme: {
    primaryColor: string; // Hex color
  };
  customSections: CustomSection[];
}

// --- NEW DYNAMIC PAGES (CMS) TYPES ---
export interface CustomPage {
  id: string;
  title: string;
  slug: string; // URL friendly identifier
  content: string; // HTML content
  isPublished: boolean;
  lastUpdated: number;
}

// --- MARKETING TYPES ---
export interface DiscountCode {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  active: boolean;
  uses: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  library: string[]; // Array of Book IDs owned
  isAdmin: boolean;
  hasSubscription: boolean;
  subscriptionExpiry?: string;
  joinedDate?: string; // New field for CRM
  totalSpent?: number; // New field for CRM
}

export interface SalesStat {
  totalRevenue: number;
  booksSold: number;
  activeSubscribers: number;
}

// --- SECURITY TYPES ---

export type SecurityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface SecurityLog {
  id: string;
  timestamp: number;
  action: string;
  user: string;
  ip: string; // Simulated IP
  level: SecurityLevel;
  details?: string;
}

export interface SecurityState {
  integrityStatus: 'SECURE' | 'COMPROMISED' | 'CHECKING';
  lastAudit: number;
  activeSessionId: string | null;
  logs: SecurityLog[];
}

// --- TOAST TYPES ---
export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

// --- DOM OVERRIDES ENGINE TYPES ---
export interface DomOverride {
  selector: string;
  path: string; // The URL path where this override applies
  html?: string;
  attributes?: Record<string, string>; // Store src, href, placeholder, etc.
  styles?: Record<string, string>;
}
