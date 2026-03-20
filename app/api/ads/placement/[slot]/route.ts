import { NextResponse } from "next/server";
import { isAdPlacementSlot, resolveDirectAdPlacement } from "@/lib/ads";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slot: string }> }
) {
  const { slot } = await context.params;

  if (!isAdPlacementSlot(slot)) {
    return NextResponse.json(
      {
        error: {
          code: "INVALID_AD_SLOT",
          message: "The requested ad slot is not configured.",
        },
      },
      { status: 404 }
    );
  }

  return NextResponse.json(resolveDirectAdPlacement(slot));
}
