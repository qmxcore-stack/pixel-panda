export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  themeColor: string; // hex or tailwind class
  tagline: string;
  bulletPoints: string[];
  ctaText: string;
  ctaBg: string;
  imageUrl?: string;
  demoImage?: string;
  demoImageWebp?: string;
  demoImageRemoteFallback?: string;
  demoImageWidth?: number;
  demoImageHeight?: number;
  liveUrl: string;
  mockupData: {
    headerTitle: string;
    subTitle: string;
    promoPrice?: string;
    normalPrice?: string;
    features: string[];
    buttonLabel: string;
    bgHeader: string;
    heroImageStyle: string;
  };
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  details: string[];
  iconName: string;
}

export interface ReviewItem {
  id: string;
  clientName: string;
  businessName: string;
  rating: number;
  comment: string;
  avatar: string;
  avatarWebp?: string;
  avatarRemoteFallback?: string;
  avatarWidth?: number;
  avatarHeight?: number;
  conversionBoost: string;
}

export interface ConsultationFormData {
  name: string;
  phone: string;
  businessType: string;
  hasExistingWebsite: string;
  targetTimeline: string;
  additionalNotes: string;
  selectedAddons: string[];
}
