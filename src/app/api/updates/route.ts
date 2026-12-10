import { NextRequest, NextResponse } from "next/server";
import { DOCUMENT_LIFECYCLES } from "@/data/documentUpdates";
import { DOCUMENT_LIFECYCLES_HI } from "@/data/documentUpdatesHi";

export function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("doc")?.trim() ?? "";

  if (!slug || !Object.prototype.hasOwnProperty.call(DOCUMENT_LIFECYCLES, slug)) {
    return NextResponse.json(
      { error: "Document update lifecycle not found." },
      { status: 404 }
    );
  }

  const bundle = DOCUMENT_LIFECYCLES[slug];
  const bundleHi = DOCUMENT_LIFECYCLES_HI[slug] ?? null;

  return NextResponse.json(
    { bundle, bundleHi },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    }
  );
}
