export enum ToolType {
  SCRIPT = 'SCRIPT',
  TRENDS = 'TRENDS',
  IMAGE = 'IMAGE'
}

export enum DashboardView {
  OVERVIEW = 'OVERVIEW',
  SCRIPTS = 'SCRIPTS',
  HISTORY = 'HISTORY',
  ANALYTICS = 'ANALYTICS',
  VOICE = 'VOICE',
  SETTINGS = 'SETTINGS',
  SCRIPT_DETAILS = 'SCRIPT_DETAILS'
}

export interface FullVideoPackage {
  titles: string[];
  description: string;
  keywords: string[];
  script: string;
  thumbnailPrompt: string;
  topic: string;
}

export interface HistoryRecord {
  id: string;
  topic: string;
  date: string;
  titlesCount: number;
  exportedTo: string[];
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  recommended?: boolean;
}

export interface Integrations {
  googleDrive: boolean;
  youtube: boolean;
}
