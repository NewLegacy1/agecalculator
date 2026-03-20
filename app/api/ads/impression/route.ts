import { NextResponse } from "next/server";
import {
  getDirectAdByCreativeId,
  isAdPlacementSlot,
  recordAdImpression,
  type ImpressionPayload,
} from "@/lib/ads";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: ImpressionPayload;

  try {
    payload = (await request.json()) as ImpressionPayload;
  } catch {
    return NextResponse.json(
      {
        error: {
          code: "INVALID_JSON",
          message: "The request body must be valid JSON.",
        },
      },
      { status: 400 }
    );
  }

  if (!payload?.creativeId || !payload?.slot) {
    return NextResponse.json(
      {
        error: {
          code: "MISSING_REQUIRED_FIELDS",
          message: "Both creativeId and slot are required.",
        },
      },
      { status: 400 }
    );
  }

  if (!isAdPlacementSlot(payload.slot)) {
    return NextResponse.json(
      {
        error: {
          code: "INVALID_AD_SLOT",
          message: "The requested ad slot is not configured.",
        },
      },
      { status: 400 }
    );
  }

  const ad = getDirectAdByCreativeId(payload.creativeId);

  if (!ad || ad.slot !== payload.slot) {
    return NextResponse.json(
      {
        error: {
          code: "AD_NOT_FOUND",
          message: "No matching direct ad was found for this slot.",
        },
      },
      { status: 404 }
    );
  }

  const event = recordAdImpression({
    creativeId: payload.creativeId,
    slot: payload.slot,
    pagePath: payload.pagePath,
    referrer: payload.referrer ?? request.headers.get("referer"),
  });

  return NextResponse.json({
    ok: true,
    event,
  });
}
