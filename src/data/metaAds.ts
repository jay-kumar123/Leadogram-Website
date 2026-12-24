import metaAdsCtaImg from '../assets/meta-ads-cta.png';
import metaAdsWhatsappImg from '../assets/meta-ads-whatsapp.png';
import type { FaqItem } from '../types/homepage';

export type CampaignLevel = 'campaigns' | 'adsets' | 'ads';
export type ChartRange = '30' | '90';
export type StatusKind = 'Active' | 'In review' | 'Paused';

export interface TableRow {
  name: string;
  status: StatusKind;
}

export interface ReasonItem {
  num: string;
  title: string;
  description: string;
}

export interface StepItem {
  num: string;
  title: string;
  description: string;
}

export const META_ASSETS = {
  whatsappIllustration: metaAdsWhatsappImg.src,
  ctaIllustration: metaAdsCtaImg.src,
} as const;

export const CAMPAIGN_LEVEL_ROWS: Record<CampaignLevel, TableRow[]> = {
  campaigns: [
    { name: 'Local enquiries', status: 'Active' },
    { name: 'New collection', status: 'In review' },
    { name: 'Service enquiries', status: 'Paused' },
  ],
  adsets: [
    { name: 'Nearby customers', status: 'Active' },
    { name: 'Returning visitors', status: 'Active' },
    { name: 'Weekend audience', status: 'Paused' },
  ],
  ads: [
    { name: 'Service image ad', status: 'Active' },
    { name: 'Offer story ad', status: 'In review' },
    { name: 'New collection ad', status: 'Paused' },
  ],
};

export const CHART_PATHS: Record<ChartRange, [string, string]> = {
  '30': [
    'M0 200 90 165 180 181 270 118 360 149 450 90 540 135 630 78 720 111 810 57 900 83 1000 39',
    'M0 214 90 203 180 175 270 188 360 171 450 176 540 135 630 142 720 107 810 119 900 89 1000 72',
  ],
  '90': [
    'M0 198 90 186 180 170 270 181 360 142 450 154 540 115 630 136 720 91 810 112 900 67 1000 46',
    'M0 219 90 210 180 206 270 188 360 194 450 167 540 174 630 145 720 151 810 120 900 108 1000 84',
  ],
};

export const META_REASONS: ReasonItem[] = [
  {
    num: '01',
    title: 'Start your way',
    description: 'Boost a post, use a template, or build a full campaign.',
  },
  {
    num: '02',
    title: 'Keep options understandable',
    description: 'Work with audiences, lookalikes, placements and ad sets.',
  },
  {
    num: '03',
    title: 'Manage in one place',
    description: 'Find campaigns and make changes at the correct level.',
  },
  {
    num: '04',
    title: 'Understand the result',
    description: 'Read graphs and metrics beside the campaign goal.',
  },
  {
    num: '05',
    title: 'Stay close to the next action',
    description: 'Connect results with leads and conversations where supported.',
  },
];

export const META_STEPS: StepItem[] = [
  {
    num: '1',
    title: 'Connect Meta assets',
    description: 'Use the business assets and ad account you are authorized to access.',
  },
  {
    num: '2',
    title: 'Choose how to start',
    description: 'Boost a post, choose a template, or create your own campaign.',
  },
  {
    num: '3',
    title: 'Set up the campaign',
    description: 'Review objective, audience, ad sets, placements, creative and destination.',
  },
  {
    num: '4',
    title: 'Review and publish',
    description: 'Check your choices and submit the ad for Meta review.',
  },
  {
    num: '5',
    title: 'Monitor and manage',
    description: 'Read graphs, find what needs attention, and act at the right level.',
  },
];

export const META_FAQS: FaqItem[] = [
  {
    question: 'Can I create more than one ad set in a campaign?',
    answer:
      'Yes, when the selected campaign setup supports it. Use multiple ad sets for meaningful differences in audiences or delivery settings, then review results at the ad set level.',
  },
  {
    question: 'Can I use custom and lookalike audiences?',
    answer:
      'The planned audience workflow includes these options. Availability depends on your connected Meta account, eligible source data, selected objective and Meta requirements.',
  },
  {
    question: 'Can I choose Facebook and Instagram placements?',
    answer:
      'You can review the placement options supported for your campaign. The exact controls and exclusions depend on the objective and format.',
  },
  {
    question: 'Is Leadogram a Meta Ads Manager alternative?',
    answer:
      'Leadogram offers a simpler way to handle its supported campaign creation, management and reporting work. It does not claim every feature in Meta Ads Manager.',
  },
  {
    question: 'Does Leadogram automatically optimize my campaigns?',
    answer:
      'No. Leadogram helps you review performance and make informed changes; it does not promise AI-generated ads or automatic targeting, creative or spend changes.',
  },
];
