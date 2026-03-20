import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";

export interface FaqItem {
  question: string;
  answer: string;
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords: readonly string[];
}

interface StructuredPageInput {
  title: string;
  description: string;
  path: string;
}

export const SITE_NAME = "CalcLife";
export const DEFAULT_META_DESCRIPTION =
  "Free online calculators for age, pregnancy due dates, and other life moments with fast, clear results.";

export const calculatorKeywordMap = {
  home: [
    "free online calculator",
    "age calculator",
    "pregnancy due date calculator",
    "how old am I calculator",
    "due date calculator",
  ],
  age: [
    "age calculator",
    "how old am I",
    "exact age calculator",
    "birthday age calculator",
    "calculate age in years months days",
    "days alive calculator",
  ],
  pregnancy: [
    "pregnancy due date calculator",
    "due date calculator",
    "when is my baby due",
    "pregnancy week calculator",
    "calculate due date from conception",
    "calculate due date from lmp",
  ],
} as const;

export const futureCalculatorKeywordPattern = [
  "Target one primary search phrase per calculator route.",
  "Pair the primary term with 3 to 6 close variants users would actually search.",
  "Match the H1, title, intro copy, and FAQ wording to the same search intent.",
  "Add internal links between calculators with related user intent.",
  "Support the metadata with visible explanatory copy instead of relying on meta keywords alone.",
];

export const futureCalculatorContentPattern = [
  "One route per calculator intent, with a single primary H1.",
  "A short intro paragraph that repeats the primary keyword naturally.",
  "The calculator UI near the top of the page.",
  "A support section explaining how the calculator works and when to use it.",
  "A visible FAQ section aligned with real search phrasing.",
  "Internal links to related calculators on the site.",
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
}: PageMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const canonical = new URL(path, siteUrl).toString();

  return {
    title,
    description,
    keywords: Array.from(keywords),
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildWebSiteStructuredData() {
  const siteUrl = getSiteUrl().toString();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: siteUrl,
    description: DEFAULT_META_DESCRIPTION,
  };
}

export function buildWebPageStructuredData({
  title,
  description,
  path,
}: StructuredPageInput) {
  const siteUrl = getSiteUrl();
  const url = new URL(path, siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: siteUrl.toString(),
    },
  };
}

export function buildFaqStructuredData(faqItems: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serializeStructuredData(data: object) {
  return JSON.stringify(data);
}
