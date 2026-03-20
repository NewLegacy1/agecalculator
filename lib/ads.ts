import { getSiteOrigin } from "@/lib/site";

export type AdPlacementSlot = "home-inline" | "age-inline" | "pregnancy-inline";

interface Advertiser {
  id: string;
  name: string;
  websiteUrl: string;
}

interface DirectAdCampaign {
  id: string;
  advertiserId: string;
  slot: AdPlacementSlot;
  headline: string;
  description: string;
  targetUrl: string;
  ctaLabel: string;
  sponsorshipLabel: string;
  startDate: string;
  endDate: string;
  active: boolean;
}

export interface DirectAdRecord {
  creativeId: string;
  advertiserName: string;
  headline: string;
  description: string;
  targetUrl: string;
  ctaLabel: string;
  sponsorshipLabel: string;
}

export type DirectAdPlacementResponse =
  | {
      slot: AdPlacementSlot;
      source: "direct";
      fallback: "google-adsense";
      ad: DirectAdRecord;
      tracking: {
        impressionUrl: string;
        clickUrl: string;
      };
    }
  | {
      slot: AdPlacementSlot;
      source: "google-adsense";
      fallback: "google-adsense";
      ad: null;
      reason: "no-eligible-campaign";
    };

export interface ImpressionPayload {
  creativeId: string;
  slot: AdPlacementSlot;
  pagePath?: string;
  referrer?: string | null;
}

interface TrackingEvent {
  creativeId: string;
  slot: AdPlacementSlot;
  pagePath?: string;
  referrer?: string | null;
  timestamp: string;
  eventType: "impression" | "click";
}

type InMemoryTrackingStore = {
  impressions: TrackingEvent[];
  clicks: TrackingEvent[];
};

declare global {
  var __calcLifeAdTracking: InMemoryTrackingStore | undefined;
}

const advertisers: Advertiser[] = [
  {
    id: "meadowfields-family-clinic",
    name: "Meadowfields Family Clinic",
    websiteUrl: "https://example.com/meadowfields-family-clinic",
  },
  {
    id: "sunrise-baby-boutique",
    name: "Sunrise Baby Boutique",
    websiteUrl: "https://example.com/sunrise-baby-boutique",
  },
  {
    id: "milestone-photo-studio",
    name: "Milestone Photo Studio",
    websiteUrl: "https://example.com/milestone-photo-studio",
  },
];

const campaigns: DirectAdCampaign[] = [
  {
    id: "age-milestone-photo-session",
    advertiserId: "milestone-photo-studio",
    slot: "age-inline",
    headline: "Celebrate milestones with a portrait session",
    description:
      "Birthday and family photography packages designed for milestone moments.",
    targetUrl: "https://example.com/milestone-photo-studio/birthday-portraits",
    ctaLabel: "View packages",
    sponsorshipLabel: "Sponsored by Milestone Photo Studio",
    startDate: "2026-01-01",
    endDate: "2027-12-31",
    active: true,
  },
  {
    id: "pregnancy-sunrise-new-parent",
    advertiserId: "sunrise-baby-boutique",
    slot: "pregnancy-inline",
    headline: "New-parent essentials curated for your due date",
    description:
      "Shop nursery, postpartum, and newborn care bundles matched to every trimester.",
    targetUrl: "https://example.com/sunrise-baby-boutique/new-parent-guide",
    ctaLabel: "Browse essentials",
    sponsorshipLabel: "Sponsored by Sunrise Baby Boutique",
    startDate: "2026-01-01",
    endDate: "2027-12-31",
    active: true,
  },
];

const validSlots = new Set<AdPlacementSlot>([
  "home-inline",
  "age-inline",
  "pregnancy-inline",
]);

function getTrackingStore(): InMemoryTrackingStore {
  if (!globalThis.__calcLifeAdTracking) {
    globalThis.__calcLifeAdTracking = {
      impressions: [],
      clicks: [],
    };
  }

  return globalThis.__calcLifeAdTracking;
}

function isCampaignEligible(campaign: DirectAdCampaign, now: Date): boolean {
  if (!campaign.active) {
    return false;
  }

  const start = new Date(`${campaign.startDate}T00:00:00Z`);
  const end = new Date(`${campaign.endDate}T23:59:59Z`);

  return start <= now && now <= end;
}

function toDirectAdRecord(campaign: DirectAdCampaign): DirectAdRecord {
  const advertiser = advertisers.find(({ id }) => id === campaign.advertiserId);

  return {
    creativeId: campaign.id,
    advertiserName: advertiser?.name ?? "Sponsored advertiser",
    headline: campaign.headline,
    description: campaign.description,
    targetUrl: campaign.targetUrl,
    ctaLabel: campaign.ctaLabel,
    sponsorshipLabel: campaign.sponsorshipLabel,
  };
}

export function isAdPlacementSlot(slot: string): slot is AdPlacementSlot {
  return validSlots.has(slot as AdPlacementSlot);
}

export function getAvailableAdSlots(): AdPlacementSlot[] {
  return Array.from(validSlots);
}

export function resolveDirectAdPlacement(
  slot: AdPlacementSlot,
  now: Date = new Date()
): DirectAdPlacementResponse {
  const campaign = campaigns.find(
    (candidate) => candidate.slot === slot && isCampaignEligible(candidate, now)
  );

  if (!campaign) {
    return {
      slot,
      source: "google-adsense",
      fallback: "google-adsense",
      ad: null,
      reason: "no-eligible-campaign",
    };
  }

  const origin = getSiteOrigin();

  return {
    slot,
    source: "direct",
    fallback: "google-adsense",
    ad: toDirectAdRecord(campaign),
    tracking: {
      impressionUrl: `${origin}/api/ads/impression`,
      clickUrl: `${origin}/api/ads/click/${campaign.id}`,
    },
  };
}

export function getDirectAdByCreativeId(
  creativeId: string
): (DirectAdRecord & { slot: AdPlacementSlot }) | null {
  const campaign = campaigns.find((candidate) => candidate.id === creativeId);

  if (!campaign) {
    return null;
  }

  return {
    ...toDirectAdRecord(campaign),
    slot: campaign.slot,
  };
}

export function recordAdImpression(payload: ImpressionPayload): TrackingEvent {
  const event: TrackingEvent = {
    creativeId: payload.creativeId,
    slot: payload.slot,
    pagePath: payload.pagePath,
    referrer: payload.referrer,
    timestamp: new Date().toISOString(),
    eventType: "impression",
  };

  const store = getTrackingStore();
  store.impressions.push(event);
  console.info("[ads] impression", event);

  return event;
}

export function recordAdClick(
  creativeId: string,
  pagePath?: string,
  referrer?: string | null
): TrackingEvent | null {
  const ad = getDirectAdByCreativeId(creativeId);

  if (!ad) {
    return null;
  }

  const event: TrackingEvent = {
    creativeId,
    slot: ad.slot,
    pagePath,
    referrer,
    timestamp: new Date().toISOString(),
    eventType: "click",
  };

  const store = getTrackingStore();
  store.clicks.push(event);
  console.info("[ads] click", event);

  return event;
}
