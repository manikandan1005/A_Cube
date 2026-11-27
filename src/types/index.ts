export interface NavItem {
  name: string;
  href: string;
}

export interface ProductItem {
  id: number;
  name: string;
  type: string;
  price: number;
  image: string;
  badge: string;
  description: string;
}

export interface CategoryItem {
  id: number;
  name: string;
  count: number;
  rowSpan: string;
  bgColor: string;
  textColor: string;
  image: string;
}

export type ServiceIconName =
  | "cake"
  | "truck"
  | "clock"
  | "heart"
  | "shield"
  | "shieldCheck";

export interface ServiceItem {
  id: string;
  icon: ServiceIconName;
  title: string;
  description: string;
}

export interface ContactInfoItem {
  id: string;
  icon: "mapPin" | "phone" | "clock";
  title: string;
  lines: string[];
}

export interface AboutHighlight {
  id: string;
  icon: "cake" | "heart" | "star";
  label: string;
}

export interface FeatureItem {
  id: string;
  badge?: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}

export interface ModuleItem {
  id: string;
  name: string;
  countLabel: string;
  description: string;
  image: string;
  accentClass: string;
}
