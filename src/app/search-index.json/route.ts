import { getIndexEntries } from "@/lib/guides-data";
import type { SearchIndex } from "@/lib/search-types";

// Static JSON regenerated at most every 5 minutes (ISR), served from the CDN.
// Admin publishes call revalidatePath("/search-index.json") for instant updates.
export const dynamic = "force-static";
export const revalidate = 300;

export async function GET() {
  const body: SearchIndex = {
    v: 1,
    generatedAt: new Date().toISOString(),
    guides: await getIndexEntries(),
  };
  return Response.json(body, {
    headers: {
      "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=86400",
    },
  });
}
