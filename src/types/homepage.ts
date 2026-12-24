export interface NavLink {
  label: string;
  href: string;
}

export interface RoleMiniItem {
  iconId: string;
  label: string;
}

export interface WorkspaceRole {
  tag: string;
  title: string;
  description: string;
  linkText: string;
  miniTitle: string;
  items: RoleMiniItem[];
  image: string;
  imageAlt: string;
  imageClassName: string;
  imageWidth: number;
  imageHeight: number;
}

export interface IndustryItem {
  iconId: string;
  title: string;
  description: string;
}

export interface RoadmapStatusItem {
  label: string;
  variant: 'now' | 'next' | 'default';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}
