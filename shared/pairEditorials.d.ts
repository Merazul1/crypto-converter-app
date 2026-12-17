export interface PairSection {
  heading: string;
  paragraphs: string[];
}

export interface PairFaq {
  q: string;
  a: string;
}

export interface PairGuideLink {
  href: string;
  label: string;
}

export interface PairPageCopy {
  title: string;
  description: string;
  h1: string;
  intro: string;
  aboutTitle: string;
  guide: PairGuideLink;
  sections: PairSection[];
  faqs: PairFaq[];
}

export function formatEditorialRate(num: number): string;

export function getPairPageCopy(
  fromSym: string,
  toSym: string,
  rate: number,
  formatRate?: (num: number) => string
): PairPageCopy | null;

export function listIndexedPairs(): string[];
