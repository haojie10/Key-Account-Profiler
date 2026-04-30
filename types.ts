
export interface Milestone {
  year: string;
  event: string;
}

export interface CompanyInfo {
  name: string;
  intro: string;
  culture: {
    vision: string;
    mission: string;
    values: string[];
  };
  history: Milestone[];
  revenue: {
    year: string;
    value: string;
    currency: string;
    segments: { name: string; value: number }[];
  };
  news: { title: string; source: string; date: string; summary: string }[];
}

export interface BrandAnalysis {
  brands: {
    name: string;
    category: string;
    skuCount: number;
    salesValue: number; // In 10k USD
    positioning: string;
    target: string;
  }[];
  brandSalesDistribution: { name: string; value: number }[];
  hotProducts: { name: string; reason: string; category: string }[];
}

export interface ProductAnalysis {
  salesByCategory: { category: string; value: number; unit: string }[];
  summary: string;
  trends: { month: string; value: number; unit: string }[];
}

export interface BusinessAnalysis {
  markets: { region: string; share: string }[];
  channels: { name: string; value: number }[];
  demographics: { label: string; male: number; female: number; description: string }[];
  futurePlanning: string[];
  devStrategy: string;
}

export interface SupplyChainAnalysis {
  strategy: string;
  partners: string[];
  logisticsNetwork: string;
  risks: string[];
}

export interface CompetitorComparison {
  name: string;
  consumerSegment: string;
  productCategories: string[];
  priceRange: string;
  channelLayout: string;
  strategyDiff: string;
}

export interface KDM {
  name: string;
  title: string;
  role: string;
  bio: string;
  email: string;
  linkedinFocus: string;
  professionalBackground: string[];
}

export interface ReportData {
  companyName: string;
  info: CompanyInfo;
  brands: BrandAnalysis;
  products: ProductAnalysis;
  business: BusinessAnalysis;
  supplyChain: SupplyChainAnalysis;
  competitors: {
    list: { name: string; share: number }[];
    comparison: CompetitorComparison[];
  };
  kdms: KDM[];
  painPoints: {
    product: string[];
    supplyChain: string[];
    market: string[];
    industryInsight: string;
  };
  suggestions: { title: string; detail: string }[];
  sources: { title: string; uri: string }[];
}
