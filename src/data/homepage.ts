import agencyTeamImg from '../assets/agency-team.webp';
import businessOwnerImg from '../assets/business-owner.webp';
import dashboardPreviewImg from '../assets/dashboard-preview.webp';
import problemGraphicImg from '../assets/problem-graphic-noline.png';
import type {
  FaqItem,
  FooterColumn,
  IndustryItem,
  NavLink,
  RoadmapStatusItem,
  WorkspaceRole,
} from '../types/homepage';

export const ASSETS = {
  problemGraphic: problemGraphicImg.src,
  businessOwner: businessOwnerImg.src,
  agencyTeam: agencyTeamImg.src,
  dashboardPreview: dashboardPreviewImg.src,
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Product', href: '/meta-ads' },
];

export const HERO_CONTENT = {
  eyebrow: 'Leadogram · Meta Ads + WhatsApp Business',
  title: 'Manage ads, leads and WhatsApp in one place.',
  ctaLabel: 'See how it works',
  ctaHref: '#problem',
  imageAlt:
    'A frustrated business owner surrounded by Meta campaigns, post boosting, WhatsApp Business, broadcasts and automations. A long straight line leads to Leadogram, where Meta Ads and WhatsApp Business are organised into clear branches.',
  imageWidth: 1024,
  imageHeight: 1536,
} as const;

export const PROBLEM_CONTENT = {
  eyebrow: 'The problem',
  firstTitle: 'Too many places to manage?',
  firstSubtitle: 'Separate interfaces, scattered connections.',
  lastTitle: 'WhatsApp Business and ads in one place.',
  lastSubtitle: 'Ad → Enquiry → Chat → Follow-up',
  lastNote: 'Google Ads · Planned next',
  imageAlt:
    'A frustrated business owner surrounded by Meta campaigns, post boosting, WhatsApp Business, broadcasts and automations. A long straight line leads to Leadogram, where Meta Ads and WhatsApp Business are organised into clear branches.',
  imageWidth: 1024,
  imageHeight: 1536,
} as const;

export const WORKSPACE_ROLES: WorkspaceRole[] = [
  {
    tag: 'Business owner',
    title: 'Your business, your team.',
    description:
      'Create your individual business account. Invite your team to help with campaigns, leads and conversations.',
    linkText: 'Ad management for small business →',
    miniTitle: 'Business account',
    items: [
      { iconId: 'icon-campaign', label: 'Campaigns' },
      { iconId: 'icon-leads', label: 'Leads' },
      { iconId: 'icon-team', label: 'Team invites' },
    ],
    image: ASSETS.businessOwner,
    imageAlt: 'Indian business owner working at her laptop while a team member works nearby',
    imageClassName: 'business-photo',
    imageWidth: 1200,
    imageHeight: 800,
  },
  {
    tag: 'Agency owner',
    title: 'Every client in the right place.',
    description:
      'Create an agency account with multiple client accounts beneath it. Invite team members and give them access to the clients they work on.',
    linkText: 'Multi-client ad management · ad management software for agencies →',
    miniTitle: 'Agency client accounts',
    items: [
      { iconId: 'icon-workspace', label: 'Client workspace 01' },
      { iconId: 'icon-workspace', label: 'Client workspace 02' },
      { iconId: 'icon-access', label: 'Team access' },
    ],
    image: ASSETS.agencyTeam,
    imageAlt: 'Indian marketing agency team reviewing client campaign plans together',
    imageClassName: 'agency-photo',
    imageWidth: 1200,
    imageHeight: 800,
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    iconId: 'icon-home',
    title: 'Real estate',
    description: 'Property enquiry → site visit follow-up',
  },
  {
    iconId: 'icon-book',
    title: 'Education & coaching',
    description: 'Admission enquiry → next conversation',
  },
  {
    iconId: 'icon-heart',
    title: 'Healthcare & clinics',
    description: 'Patient enquiry → appointment follow-up',
  },
  {
    iconId: 'icon-bag',
    title: 'E-commerce & D2C',
    description: 'Product question → customer reply',
  },
  {
    iconId: 'icon-coins',
    title: 'Finance & insurance',
    description: 'Service enquiry → follow-up',
  },
];

export const ROADMAP_STATUSES: RoadmapStatusItem[] = [
  { label: 'Meta Ads + WhatsApp Business · Starting focus', variant: 'now' },
  { label: 'Google Ads · Planned next', variant: 'next' },
  { label: 'LinkedIn Ads · Later', variant: 'default' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Can I manage Google Ads in Leadogram today?',
    answer:
      'Not yet. Meta Ads and WhatsApp Business are the starting focus. Google Ads is planned next.',
  },
  {
    question: "Can an agency keep each client's work separate?",
    answer:
      'Yes. The agency account contains separate client accounts, and team members receive access to the clients they work on. Business owners can also invite their own team to their business account.',
  },
  {
    question: 'Are WhatsApp broadcasts the same as Click to WhatsApp ads?',
    answer:
      'No. A Click to WhatsApp ad runs through Meta and opens a chat. A broadcast sends WhatsApp messages to a selected audience when the account is ready to use that feature.',
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'Meta Ads', href: '/meta-ads' },
      { label: 'WhatsApp Business', href: '#whatsapp' },
      { label: 'Leads', href: '#answers' },
      { label: 'Automations', href: '#whatsapp' },
    ],
  },
  {
    heading: 'For you',
    links: [
      { label: 'Business owners', href: '#workspaces' },
      { label: 'Agencies', href: '#workspaces' },
      { label: 'Industries', href: '#industries' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { label: 'Questions', href: '#questions' },
      { label: 'Contact', href: '#final' },
      { label: 'Back to top ↑', href: '#top' },
    ],
  },
];
