import { BookOpen, CircleDollarSign, Heart, House, ShoppingBag, type LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface FeaturePillItem {
  label: string;
  variant?: 'blue' | 'pink';
}

export interface IndustryCardItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Meta Ads', href: '#problem' },
  { label: 'WhatsApp', href: '#solution' },
  { label: 'Workspaces', href: '#workspaces' },
  { label: 'Industries', href: '#industries' },
];

export const PILL_ROW_PRIMARY: FeaturePillItem[] = [
  { label: 'Meta Ads', variant: 'blue' },
  { label: 'Campaign Manager', variant: 'blue' },
  { label: 'Whatsapp API', variant: 'blue' },
];

export const PILL_ROW_SECONDARY: FeaturePillItem[] = [
  { label: 'Broadcast', variant: 'blue' },
  { label: 'Post Boosting', variant: 'pink' },
  { label: 'Whatsapp Ads', variant: 'blue' },
  { label: 'Client reports', variant: 'blue' },
];

export const PROBLEM_PILL_ROWS: FeaturePillItem[][] = [
  PILL_ROW_PRIMARY,
  PILL_ROW_SECONDARY,
];

export const BOTTOM_PILL_ROWS: FeaturePillItem[][] = [
  PILL_ROW_PRIMARY,
  PILL_ROW_SECONDARY,
  PILL_ROW_SECONDARY,
  PILL_ROW_SECONDARY,
];

export const INDUSTRIES: IndustryCardItem[] = [
  {
    title: 'Real estate',
    description: 'Property enquiry → site visit follow-up',
    icon: House,
  },
  {
    title: 'Education & coaching',
    description: 'Admission enquiry → next conversation',
    icon: BookOpen,
  },
  {
    title: 'Healthcare & clinics',
    description: 'Patient enquiry → appointment follow-up',
    icon: Heart,
  },
  {
    title: 'E-commerce & D2C',
    description: 'Product question → customer reply',
    icon: ShoppingBag,
  },
  {
    title: 'Finance & insurance',
    description: 'Service enquiry → follow-up',
    icon: CircleDollarSign,
  },
];
