import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/updates/route";

describe("/api/updates route handler", () => {
  it("returns verified bundle and Hindi translations for a valid document slug with cache headers", async () => {
    const req = new NextRequest("http://localhost:3000/api/updates?doc=pan-card");
    const res = GET(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toContain("max-age=3600");
    const data = await res.json();
    expect(data.bundle.docSlug).toBe("pan-card");
    expect(data.bundle.updateOptions.length).toBeGreaterThan(0);
    expect(data.bundleHi).toBeTruthy();
  });

  it("returns 404 for unknown or missing document slugs", async () => {
    const unknownReq = new NextRequest(
      "http://localhost:3000/api/updates?doc=not-a-real-doc"
    );
    expect(GET(unknownReq).status).toBe(404);

    const protoReq = new NextRequest(
      "http://localhost:3000/api/updates?doc=toString"
    );
    expect(GET(protoReq).status).toBe(404);
  });
});
