/**
 * Extracts pagination offset and limit from MBTA API pagination URLs
 * Example URL: "https://api-v3.mbta.com/vehicles?page[limit]=6&page[offset]=462"
 * Returns: { offset: 462, limit: 6 }
 */
export function parsePaginationUrl(url: string | undefined): {
  offset: number;
  limit: number;
} | null {
  if (!url) return null;

  try {
    const urlObj = new URL(url);
    const offset = urlObj.searchParams.get('page[offset]');
    const limit = urlObj.searchParams.get('page[limit]');

    if (offset === null || limit === null) return null;

    return {
      offset: parseInt(offset, 10),
      limit: parseInt(limit, 10),
    };
  } catch {
    return null;
  }
}
