export interface DestinationQuickLink {
  label: string;
  href: string;
}

export interface DestinationItineraryDay {
  day: string;
  title: string;
  details: string;
}

export interface DestinationBudgetRow {
  item: string;
  cost: string;
}

export interface DestinationStayOption {
  area: string;
  bestFor: string;
  note: string;
}

export interface DestinationItem {
  slug: string;
  name: string;
  country: string;
  region: string;
  bestSeason: string;
  currency: string;
  dailyBudget: string;
  image: string;
  summary: string;
  overview?: string;
  highlights?: string[];
  quickJumpLinks?: DestinationQuickLink[];
  itinerary?: DestinationItineraryDay[];
  budgetBreakdown?: DestinationBudgetRow[];
  whereToStay?: DestinationStayOption[];
  gettingAround?: string[];
  localFood?: string[];
  packingTips?: string[];
  travelTips?: string[];
}

export interface BlogProTip {
  title: string;
  description: string;
}

export interface BlogPostItem {
  id: number;
  slug: string;
  category: string;
  destinationSlug: string;
  location: string;
  readTime: string;
  date: string;
  bestTime: string;
  budget: string;
  transport: string;
  title: string;
  summary: string;
  image: string;
  content: string[];
  keyTakeaways?: string[];
  proTips?: BlogProTip[];
}

export interface PageBannerKey {
  pageKey:
    | "about"
    | "destinations"
    | "blog"
    | "gallery"
    | "faq"
    | "contact"
    | "privacyPolicy"
    | "thankYou";
}
