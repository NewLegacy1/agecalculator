import { NextResponse } from "next/server";
import { getDirectAdByCreativeId, recordAdClick } from "@/lib/ads";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ creativeId: string }> }
) {
  const { creativeId } = await context.params;
  const ad = getDirectAdByCreativeId(creativeId);

  if (!ad) {
    return NextResponse.json(
      {
        error: {
          code: "AD_NOT_FOUND",
          message: "No matching direct ad was found.",
        },
      },
      { status: 404 }
    );
  }

  const requestUrl = new URL(request.url);
  const pagePath = requestUrl.searchParams.get("pagePath") ?? undefined;
  const referrer = request.headers.get("referer");

  recordAdClick(creativeId, pagePath, referrer);

  return NextResponse.redirect(ad.targetUrl, {
    status: 307,
  });
}
