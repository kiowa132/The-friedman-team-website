// Shared types for the real-page-image guide system (as opposed to the
// old structured-text GuideContent system, which has been retired - all
// three current guides are real designed page images, not re-transcribed
// HTML content).

export interface HandbookPage {
  image: string;
  label: string; // shown in the table of contents
}

// The plain-text version of a guide, shown under the designed flipbook.
// The flipbook pages are images, which Google and AI tools (ChatGPT,
// Perplexity, Gemini) cannot read; this text is what they read, index and
// quote. Keep it the same facts as the designed pages.
export interface GuideTable {
  head: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: GuideTable;
  note?: string;
  kylesTake?: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideArticle {
  // 2 to 3 sentences that answer the guide's main question directly.
  answer: string;
  sections: GuideSection[];
  // How many sections (from the top) anyone can read. The rest stay locked
  // behind the same lead form as the flipbook. Default 1. The answer and
  // the FAQ are always free (they are what Google and AI tools quote).
  freeSections?: number;
  faq: GuideFaq[];
  sources: string;
  updated: string; // e.g. "October 2026"
  datePublished: string; // ISO, e.g. "2026-09-21"
  dateModified: string; // ISO
  // The broker's own line, shown beside Kyle's number when set. Maryland team advertising must carry it (Business Occupations 17-547(b)(3)).
  officePhone?: string;
}

export interface HandbookGuide {
  slug: string;
  title: string;
  subtitle: string;
  edition: string;
  description: string;
  category: string;
  estimatedReadMinutes: number;
  lastUpdated: string;
  pageCount: number;
  coverImage: string;
  pdfUrl: string;
  pages: HandbookPage[];
  whatsInside: string[];
  article?: GuideArticle;
}
